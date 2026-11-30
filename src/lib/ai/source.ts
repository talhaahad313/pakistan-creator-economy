import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { AiError } from "./provider";

/**
 * Source material handling for the AI assistant.
 *
 * Editorial rule: the assistant only works from material we have actually
 * read. If a page cannot be fetched, or there is too little text, we say so
 * and stop. We never produce a "summary" from a headline or a URL alone.
 */

/** Below this, there is not enough to summarise responsibly. */
export const MIN_SOURCE_CHARS = 600;
/** Above this, the editor should trim the source to the relevant part. */
export const MAX_SOURCE_CHARS = 120_000;

const MAX_BYTES = 2_000_000;
const TIMEOUT_MS = 12_000;
const MAX_REDIRECTS = 3;

export type SourceFetchResult =
  | { ok: true; text: string; title: string | null; finalUrl: string }
  | { ok: false; reason: string };

export function assertEnoughSource(text: string): string {
  const cleaned = text.replace(/\u0000/g, "").trim();
  if (cleaned.length < MIN_SOURCE_CHARS) {
    throw new AiError(
      cleaned.length === 0
        ? "There is no source material to work from. Paste the full article text or transcript, or fetch it from the source link. The assistant will not write from a headline alone."
        : `The source material is too short to summarise reliably (${cleaned.length} characters). Paste the full article text or transcript.`,
      "insufficient_source",
    );
  }
  if (cleaned.length > MAX_SOURCE_CHARS) {
    throw new AiError(
      `The source material is very long (${cleaned.length.toLocaleString("en")} characters). Trim it to the relevant section, under ${MAX_SOURCE_CHARS.toLocaleString("en")} characters, and try again.`,
      "too_long",
    );
  }
  return cleaned;
}

function isPrivateAddress(address: string): boolean {
  const version = isIP(address);
  if (version === 4) {
    const [a, b] = address.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  if (version === 6) {
    const lower = address.toLowerCase();
    if (lower.startsWith("::ffff:")) return isPrivateAddress(lower.slice(7));
    return (
      lower === "::" ||
      lower === "::1" ||
      lower.startsWith("fc") ||
      lower.startsWith("fd") ||
      lower.startsWith("fe8") ||
      lower.startsWith("fe9") ||
      lower.startsWith("fea") ||
      lower.startsWith("feb")
    );
  }
  return true;
}

/** Only public http(s) hosts may be fetched, so the server cannot be pointed at internal systems. */
async function assertPublicUrl(raw: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("That is not a valid link.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Only http and https links can be fetched.");
  if (url.username || url.password) throw new Error("Links containing credentials cannot be fetched.");

  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (/(^|\.)(localhost|local|internal|lan|home|corp)$/i.test(host)) throw new Error("That address is not public.");

  if (isIP(host)) {
    if (isPrivateAddress(host)) throw new Error("That address is not public.");
    return url;
  }
  const addresses = await lookup(host, { all: true }).catch(() => []);
  if (addresses.length === 0) throw new Error("That site could not be found.");
  if (addresses.some((a) => isPrivateAddress(a.address))) throw new Error("That address is not public.");
  return url;
}

function decodeEntities(text: string): string {
  const named: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—",
    lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…", copy: "©",
  };
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(Number.parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name) => named[name.toLowerCase()] ?? m);
}

/** Best-effort readable text from an HTML page. Not a full readability parser. */
export function htmlToText(html: string): { text: string; title: string | null } {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].replace(/\s+/g, " ").trim()) : null;

  let body = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|iframe|template|form|nav|header|footer|aside)\b[\s\S]*?<\/\1>/gi, " ");

  // Prefer the main article container when the page marks one.
  const article = body.match(/<article\b[\s\S]*<\/article>/i) ?? body.match(/<main\b[\s\S]*<\/main>/i);
  if (article && article[0].length > 1500) body = article[0];

  const text = decodeEntities(
    body
      .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/blockquote|\/section)\b[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return { text, title };
}

/**
 * Fetch a source page and return its readable text. Every failure is
 * reported as a reason the editor can act on; nothing is guessed.
 */
export async function fetchSourceText(rawUrl: string): Promise<SourceFetchResult> {
  try {
    let url = await assertPublicUrl(rawUrl);

    if (/(^|\.)(youtube\.com|youtu\.be)$/i.test(url.hostname)) {
      return {
        ok: false,
        reason:
          "Video pages do not include the transcript. Open the video's transcript, copy it and paste it into the source material box.",
      };
    }

    let response: Response | null = null;
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      response = await fetch(url, {
        redirect: "manual",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; EditorialResearchBot/1.0)",
          Accept: "text/html,application/xhtml+xml,text/plain;q=0.9",
        },
      });
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) break;
        // Re-check every redirect target before following it.
        url = await assertPublicUrl(new URL(location, url).toString());
        continue;
      }
      break;
    }

    if (!response) return { ok: false, reason: "The source could not be reached." };
    if (response.status >= 300 && response.status < 400) {
      return { ok: false, reason: "The source redirected too many times." };
    }
    if (response.status === 401 || response.status === 403) {
      return {
        ok: false,
        reason: `The source refused access (HTTP ${response.status}). It may be paywalled or block automated readers. Paste the text instead.`,
      };
    }
    if (!response.ok) return { ok: false, reason: `The source returned an error (HTTP ${response.status}).` };

    const type = response.headers.get("content-type") ?? "";
    if (!/text\/html|application\/xhtml|text\/plain/i.test(type)) {
      return { ok: false, reason: "The link is not a web page (it may be a PDF, image or video). Paste the text instead." };
    }

    const reader = response.body?.getReader();
    if (!reader) return { ok: false, reason: "The source returned no content." };
    const chunks: Uint8Array[] = [];
    let received = 0;
    while (received < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
    }
    await reader.cancel().catch(() => {});

    const raw = new TextDecoder("utf-8", { fatal: false }).decode(Buffer.concat(chunks).subarray(0, MAX_BYTES));
    const { text, title } = /text\/plain/i.test(type) ? { text: raw.trim(), title: null } : htmlToText(raw);

    if (text.length < MIN_SOURCE_CHARS) {
      return {
        ok: false,
        reason:
          "Very little readable text was found at that link. The page may load its content with JavaScript or sit behind a paywall. Paste the text instead.",
      };
    }
    return { ok: true, text: text.slice(0, MAX_SOURCE_CHARS), title, finalUrl: url.toString() };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/timeout|aborted/i.test(message)) return { ok: false, reason: "The source took too long to respond." };
    if (/not public|not a valid link|Only http|credentials|could not be found/.test(message)) {
      return { ok: false, reason: message };
    }
    console.error("[ai] source fetch failed:", message);
    return { ok: false, reason: "The source could not be fetched. Paste the text instead." };
  }
}
