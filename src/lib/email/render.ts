import { CONSENT_TEXT, SITE_NAME, newsletterTypeLabel } from "../constants";
import type { Edition, EditionBlock } from "../types";

/**
 * Renders a newsletter edition to email-safe HTML and plain text.
 *
 * Pure and dependency-free so the same function produces the live preview in
 * the admin builder (in the browser) and the real email (on the server).
 * Layout uses tables and inline styles because email clients ignore most CSS.
 */

export type EditionEmailInput = Pick<
  Edition,
  "title" | "subject" | "preview_text" | "introduction" | "content" | "newsletter_type" | "slug"
>;

export type RenderOptions = {
  /** Site origin without trailing slash, e.g. https://example.com */
  siteUrl: string;
  /** Per-subscriber unsubscribe page. Required for real sends. */
  unsubscribeUrl: string;
  /** Marks test sends in the footer. */
  isTest?: boolean;
};

const INK = "#101410";
const SLATE = "#4a4f49";
const RULE = "#dcdad0";
const RED = "#0e7a43"; // brand accent (green since the 30 Nov 2026 redesign)
const SERIF = "'Helvetica Neue', Helvetica, Arial, sans-serif"; // headline stack: email clients cannot load the site's display font
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Internal paths become absolute; anything that is not http(s) is dropped. */
export function absoluteUrl(url: string, siteUrl: string): string {
  const value = (url ?? "").trim();
  if (!value) return "";
  if (value.startsWith("/")) return `${siteUrl}${value}`;
  return /^https?:\/\//i.test(value) ? value : "";
}

function paragraphs(text: string, style: string): string {
  return text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="${style}">${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function blockHtml(block: EditionBlock, index: number | null, siteUrl: string): string {
  const link = absoluteUrl(block.link_url, siteUrl) || absoluteUrl(block.source_url, siteUrl);
  const sourceUrl = absoluteUrl(block.source_url, siteUrl);
  const headline = escapeHtml(block.headline);

  const parts: string[] = [];
  if (block.label) {
    parts.push(
      `<p style="margin:0 0 6px;font-family:${SANS};font-size:11px;line-height:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${SLATE};">${escapeHtml(block.label)}</p>`,
    );
  }
  if (block.headline) {
    parts.push(
      `<h2 style="margin:0 0 8px;font-family:${SERIF};font-size:21px;line-height:27px;font-weight:700;color:${INK};">${
        link ? `<a href="${escapeHtml(link)}" style="color:${INK};text-decoration:none;">${headline}</a>` : headline
      }</h2>`,
    );
  }
  if (block.summary) {
    parts.push(paragraphs(block.summary, `margin:0 0 10px;font-family:${SANS};font-size:16px;line-height:25px;color:${INK};`));
  }
  if (block.why_it_matters) {
    parts.push(
      `<p style="margin:0 0 10px;padding-left:12px;border-left:3px solid ${RED};font-family:${SANS};font-size:15px;line-height:23px;color:${INK};"><strong>Why it matters:</strong> ${escapeHtml(block.why_it_matters)}</p>`,
    );
  }
  const links: string[] = [];
  if (link && link !== sourceUrl) {
    links.push(`<a href="${escapeHtml(link)}" style="color:${RED};font-weight:600;text-decoration:underline;">Read more</a>`);
  }
  if (block.source_name || sourceUrl) {
    const name = escapeHtml(block.source_name || sourceUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]);
    links.push(
      sourceUrl
        ? `Source: <a href="${escapeHtml(sourceUrl)}" style="color:${SLATE};text-decoration:underline;">${name}</a>`
        : `Source: ${name}`,
    );
  }
  if (links.length) {
    parts.push(`<p style="margin:0;font-family:${SANS};font-size:13px;line-height:20px;color:${SLATE};">${links.join(" &nbsp;·&nbsp; ")}</p>`);
  }

  const number =
    index === null
      ? ""
      : `<td width="44" valign="top" style="width:44px;font-family:${SERIF};font-size:24px;line-height:27px;font-weight:700;color:${RED};">${String(index).padStart(2, "0")}</td>`;

  return `<tr><td style="padding:22px 0;border-top:1px solid ${RULE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${number}<td valign="top">${parts.join("")}</td></tr></table>
</td></tr>`;
}

export function renderEditionEmail(edition: EditionEmailInput, options: RenderOptions) {
  const { siteUrl, unsubscribeUrl, isTest } = options;
  const subject = (edition.subject || edition.title || SITE_NAME).trim();
  const typeName = newsletterTypeLabel(edition.newsletter_type) || "Newsletter";
  const preview = (edition.preview_text || edition.introduction || "").trim().slice(0, 180);
  const blocks = (edition.content ?? []).filter((b) => b.headline || b.summary);

  let storyIndex = 0;
  const blocksHtml = blocks
    .map((block) => blockHtml(block, block.kind === "story" ? ++storyIndex : null, siteUrl))
    .join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f1f0ea;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f1f0ea;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-top:4px solid ${INK};">
<tr><td style="padding:28px 28px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="bottom">
<a href="${escapeHtml(siteUrl)}" style="text-decoration:none;">
<span style="display:block;font-family:${SANS};font-size:10px;line-height:14px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${RED};">Pakistan</span>
<span style="display:block;font-family:${SERIF};font-size:24px;line-height:28px;font-weight:700;color:${INK};">Creator Economy</span>
</a>
</td>
<td valign="bottom" align="right" style="font-family:${SANS};font-size:12px;line-height:18px;color:${SLATE};">${escapeHtml(typeName)}</td>
</tr></table>
</td></tr>
<tr><td style="padding:0 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td style="padding:22px 0 6px;border-top:2px solid ${INK};">
<h1 style="margin:0 0 14px;font-family:${SERIF};font-size:30px;line-height:35px;font-weight:700;color:${INK};">${escapeHtml(subject)}</h1>
${edition.introduction ? paragraphs(edition.introduction, `margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:25px;color:${INK};`) : ""}
</td></tr>
${blocksHtml}
</table>
</td></tr>
<tr><td style="padding:24px 28px 30px;border-top:2px solid ${INK};font-family:${SANS};font-size:12px;line-height:19px;color:${SLATE};">
${isTest ? `<p style="margin:0 0 10px;color:${RED};font-weight:700;">This is a test send. It was not sent to subscribers.</p>` : ""}
<p style="margin:0 0 10px;">You are receiving this because you subscribed to ${escapeHtml(SITE_NAME)} newsletters at <a href="${escapeHtml(siteUrl)}" style="color:${SLATE};text-decoration:underline;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>.</p>
<p style="margin:0;"><a href="${escapeHtml(unsubscribeUrl)}" style="color:${INK};font-weight:700;text-decoration:underline;">Unsubscribe</a> &nbsp;·&nbsp; <a href="${escapeHtml(`${siteUrl}/newsletter/${edition.slug}`)}" style="color:${SLATE};text-decoration:underline;">Read in your browser</a> &nbsp;·&nbsp; <a href="${escapeHtml(`${siteUrl}/privacy`)}" style="color:${SLATE};text-decoration:underline;">Privacy</a></p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  // Plain-text alternative: improves deliverability and accessibility.
  storyIndex = 0;
  const textBlocks = blocks.map((block) => {
    const lines: string[] = [];
    const link = absoluteUrl(block.link_url, siteUrl) || absoluteUrl(block.source_url, siteUrl);
    const sourceUrl = absoluteUrl(block.source_url, siteUrl);
    if (block.label) lines.push(block.label.toUpperCase());
    if (block.headline) lines.push(block.kind === "story" ? `${++storyIndex}. ${block.headline}` : block.headline);
    if (block.summary) lines.push(block.summary);
    if (block.why_it_matters) lines.push(`Why it matters: ${block.why_it_matters}`);
    if (link) lines.push(`Read more: ${link}`);
    if (block.source_name || sourceUrl) lines.push(`Source: ${[block.source_name, sourceUrl].filter(Boolean).join(" ")}`);
    return lines.join("\n");
  });

  const text = [
    `${SITE_NAME} | ${typeName}`,
    subject,
    edition.introduction ?? "",
    ...textBlocks,
    "----",
    isTest ? "This is a test send. It was not sent to subscribers." : "",
    `You are receiving this because you subscribed to ${SITE_NAME} newsletters.`,
    `Unsubscribe: ${unsubscribeUrl}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return { subject, html, text };
}

/** Kept next to the renderer so the wording emailed and the wording agreed to stay together. */
export const SUBSCRIPTION_CONSENT = CONSENT_TEXT;
