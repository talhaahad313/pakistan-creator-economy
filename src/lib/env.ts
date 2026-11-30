/**
 * Central place for reading configuration. Nothing here throws when a value
 * is missing: each integration reports whether it is configured so the app
 * can degrade clearly (see the Settings page in the admin dashboard).
 *
 * Only NEXT_PUBLIC_* values are ever sent to the browser. Never import the
 * server-only getters below into a Client Component.
 */

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

/** Publishable (formerly "anon") key. Safe for the browser; RLS protects data. */
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

/** Canonical site origin without a trailing slash. */
export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // Vercel sets these automatically; they make previews work with no setup.
  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();

// --- Server-only -----------------------------------------------------------

export function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const from = process.env.NEWSLETTER_FROM_EMAIL ?? "";
  const replyTo = process.env.NEWSLETTER_REPLY_TO ?? "";
  return {
    provider: "resend" as const,
    apiKey,
    from,
    replyTo,
    configured: Boolean(apiKey && from),
    missing: [
      !apiKey && "RESEND_API_KEY",
      !from && "NEWSLETTER_FROM_EMAIL",
    ].filter(Boolean) as string[],
  };
}

export type AiProviderName = "anthropic" | "openai";

export function getAiConfig() {
  const provider = (process.env.AI_PROVIDER ?? "anthropic").toLowerCase() as AiProviderName;
  const apiKey = process.env.AI_API_KEY ?? "";
  const model = process.env.AI_MODEL ?? "";
  const baseUrl = process.env.AI_BASE_URL ?? "";
  return {
    provider,
    apiKey,
    model,
    baseUrl,
    configured: Boolean(apiKey),
    missing: [!apiKey && "AI_API_KEY"].filter(Boolean) as string[],
  };
}
