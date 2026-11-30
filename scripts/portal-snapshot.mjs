#!/usr/bin/env node
/**
 * npm run snapshot [-- <site-url>]
 *
 * Saves the portal's homepage as ONE self-contained HTML file in the project
 * root, named with today's date:
 *
 *   Pakistan Creator Economy Portal - 30 Nov 2026.html
 *
 * The file opens by double-click with no internet connection: styles and the
 * brand fonts are embedded and scripts are removed. Every link in it points to
 * the live site, so it is a shareable preview, not a second copy of the app.
 * Run it again after a release to produce a new dated file. A second snapshot
 * on the same day is saved as "... (2).html", so an earlier one is never
 * overwritten.
 */
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = (process.argv[2] ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://pakistan-creator-economy.vercel.app").replace(/\/+$/, "");

const now = new Date();
const part = (options) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", ...options }).format(now);
const shortDate = `${part({ day: "numeric" })} ${part({ month: "short" })} ${part({ year: "numeric" })}`;
const longDate = part({ day: "numeric", month: "long", year: "numeric" });

async function get(url, as = "text") {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  return as === "buffer" ? Buffer.from(await response.arrayBuffer()) : response.text();
}

/** Inline the stylesheet, embedding only the Latin font files it needs. */
async function inlineCss(cssUrl) {
  let css = await get(cssUrl);
  const faces = css.match(/@font-face\s*{[^}]*}/g) ?? [];
  for (const face of faces) {
    const range = face.match(/unicode-range:([^;}]*)/i)?.[1] ?? "";
    // Subsets for other scripts (Cyrillic, Greek, Vietnamese...) are dropped.
    // The Latin subset is written "U+0000-00FF" or, minified, "U+??".
    if (range && !/U\+(?:\?\?(?![0-9A-F?])|0{1,4}-0{0,2}FF\b)/i.test(range)) {
      css = css.replace(face, "");
      continue;
    }
    let embedded = face;
    for (const match of face.matchAll(/url\((["']?)([^)"']+)\1\)/g)) {
      if (match[2].startsWith("data:")) continue;
      const font = await get(new URL(match[2], cssUrl).href, "buffer");
      embedded = embedded.replace(match[0], `url(data:font/woff2;base64,${font.toString("base64")})`);
    }
    css = css.replace(face, embedded);
  }
  return css;
}

let html = await get(`${base}/`);

const styles = [];
for (const link of html.match(/<link\b[^>]*rel="stylesheet"[^>]*>/g) ?? []) {
  const href = link.match(/href="([^"]+)"/)?.[1];
  if (href) styles.push(await inlineCss(new URL(href.replace(/&amp;/g, "&"), `${base}/`).href));
  html = html.replace(link, "");
}

html = html
  // No scripts: the file is a static picture of the page.
  .replace(/<script\b[\s\S]*?<\/script>/g, "")
  .replace(/<link\b[^>]*rel="(?:preload|modulepreload|prefetch)"[^>]*>/g, "")
  // Links and images go to the live site.
  .replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`)
  // Forms cannot submit from a file. They open the live newsletter page
  // instead, and field names are removed so nothing typed here is sent.
  .replace(/<form\b[^>]*>/g, `<form action="${base}/newsletter" method="get" target="_blank">`)
  .replace(/(<input\b[^>]*?)\sname="[^"]*"/g, "$1")
  .replace(/<title>[\s\S]*?<\/title>/, `<title>Pakistan Creator Economy Portal - ${shortDate}</title>`)
  .replace("</head>", `<style>${styles.join("\n")}</style></head>`)
  .replace(
    /(<body\b[^>]*>)/,
    `$1<div style="background:#f4f4f4;border-bottom:1px solid #e3e3e3;color:#5c5c5c;font:500 12px/1.5 -apple-system,Segoe UI,Arial,sans-serif;padding:8px 20px;text-align:center">Pakistan Creator Economy Portal &middot; snapshot of the homepage saved ${longDate} &middot; live site: <a href="${base}" style="color:#171717;font-weight:700;text-decoration:underline">${base.replace(/^https?:\/\//, "")}</a></div>`,
  );

const name = `Pakistan Creator Economy Portal - ${shortDate}`;
let file = join(root, `${name}.html`);
for (let n = 2; existsSync(file); n++) file = join(root, `${name} (${n}).html`);
writeFileSync(file, html);
console.log(`Saved ${file}`);
console.log(`${(Buffer.byteLength(html) / 1024).toFixed(0)} KB, from ${base}`);
