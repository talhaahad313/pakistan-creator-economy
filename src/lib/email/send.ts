import "server-only";
import { getEmailConfig } from "../env";

/**
 * Email delivery through Resend's HTTP API (https://resend.com/docs/api-reference).
 *
 * Credentials come from the environment:
 *   RESEND_API_KEY         API key (server-side only)
 *   NEWSLETTER_FROM_EMAIL  e.g.  Pakistan Creator Economy <newsletter@yourdomain.com>
 *                          The domain must be verified in Resend.
 *   NEWSLETTER_REPLY_TO    optional reply address
 *
 * When these are missing, isEmailConfigured() is false and the newsletter
 * builder still works for writing, previewing and approving; only the send
 * buttons are disabled.
 *
 * To switch provider, re-implement sendBatch() here. Nothing else calls Resend.
 */

export type OutgoingEmail = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Extra headers, e.g. List-Unsubscribe. */
  headers?: Record<string, string>;
};

export type SendResult =
  | { ok: true; ids: (string | null)[] }
  | { ok: false; error: string; /** True when retrying cannot help (bad key, unverified domain). */ fatal: boolean };

// RESEND_API_URL is only for tests and the local outbox (npm run dev:local).
const ENDPOINT = process.env.RESEND_API_URL || "https://api.resend.com/emails/batch";
export const BATCH_SIZE = 100;

export function isEmailConfigured(): boolean {
  return getEmailConfig().configured;
}

export function emailStatus() {
  const config = getEmailConfig();
  return { configured: config.configured, missing: config.missing, from: config.from };
}

/** Send up to 100 individual emails in one request. Each recipient gets their own message. */
export async function sendBatch(emails: OutgoingEmail[], idempotencyKey?: string): Promise<SendResult> {
  const config = getEmailConfig();
  if (!config.configured) {
    return { ok: false, fatal: true, error: `Email sending is not configured (missing ${config.missing.join(", ")}).` };
  }
  if (emails.length === 0) return { ok: true, ids: [] };
  if (emails.length > BATCH_SIZE) {
    return { ok: false, fatal: true, error: `A batch can contain at most ${BATCH_SIZE} emails.` };
  }

  const payload = emails.map((email) => ({
    from: config.from,
    to: [email.to],
    subject: email.subject,
    html: email.html,
    text: email.text,
    ...(config.replyTo ? { reply_to: config.replyTo } : {}),
    ...(email.headers ? { headers: email.headers } : {}),
  }));

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { message?: string; name?: string } | null;
      const detail = body?.message ?? `HTTP ${response.status}`;
      // 401/403: key or domain problem. 422: invalid request. None are fixed by retrying.
      const fatal = [400, 401, 403, 422].includes(response.status);
      console.error("[email] send failed:", response.status, body?.name ?? "", detail);
      return {
        ok: false,
        fatal,
        error:
          response.status === 401
            ? "The email API key was rejected. Check RESEND_API_KEY."
            : response.status === 403
              ? `The email provider refused the send: ${detail}. Check that the sending domain is verified.`
              : response.status === 429
                ? "The email provider is rate limiting sends. Wait a minute and press Resume."
                : `The email provider returned an error: ${detail}`,
      };
    }

    const body = (await response.json().catch(() => null)) as { data?: { id?: string }[] } | null;
    const ids = emails.map((_, i) => body?.data?.[i]?.id ?? null);
    return { ok: true, ids };
  } catch (error) {
    console.error("[email] network error:", error instanceof Error ? error.message : error);
    return { ok: false, fatal: false, error: "Could not reach the email provider. Check the connection and press Resume." };
  }
}
