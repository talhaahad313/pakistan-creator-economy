#!/usr/bin/env node
/**
 * npm run carousels [-- <filter>] [-- --footer=@handle] [-- --no-video]
 *
 * Renders the carousels written in content/carousels/*.json into the
 * "Instagram Carousels" folder in the project root. Each carousel gets its
 * own folder holding:
 *
 *   slide-01.png ...   still slides, 1080 x 1350
 *   slide-01.mp4 ...   the same slides with motion, as six-second loops
 *   caption.txt        caption and hashtags
 *
 * The slides are drawn by the same component the dashboard uses
 * (src/components/carousel/Slide.tsx), so these files look exactly like a
 * carousel exported from /admin/carousels. Nothing is posted: posting to
 * Instagram is manual.
 *
 * How it works: the component is compiled with TypeScript, rendered to HTML
 * with React, and photographed by a headless Google Chrome driven over its
 * DevTools pipe. Every slide is checked for text that does not fit, the brand
 * fonts are confirmed to have loaded, and every PNG's pixel size is read back.
 * For the videos, the motion is defined here as CSS attached to the slide's
 * `data-a` attributes; Chrome is stepped through the loop one frame at a time
 * and the frames are encoded with ffmpeg if it is installed, otherwise with
 * the Mac's own encoder (scripts/carousel-video.swift).
 *
 * Every element is on screen from the first frame and every motion returns to
 * where it started, so a video loops without a jump and its first frame is a
 * finished slide.
 *
 * Needs Google Chrome (set CHROME_PATH if it is somewhere unusual) and an
 * internet connection for the fonts.
 */
import { execFile, spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "content", "carousels");
const outputDir = join(root, "Instagram Carousels");

const args = process.argv.slice(2);
const footerArg = args.find((a) => a.startsWith("--footer="))?.slice("--footer=".length);
const wantVideo = !args.includes("--no-video");
const filter = args.find((a) => !a.startsWith("--"))?.toLowerCase();

const LOOP_MS = 6000;
const FPS = 30;
const TABS = 4;

// ---------------------------------------------------------------------------
// 1. Compile the real slide component so this script can never drift from it.
// ---------------------------------------------------------------------------
const buildDir = join(root, "node_modules", ".cache", "carousel-export");
mkdirSync(buildDir, { recursive: true });

function compile(sourcePath, outName) {
  const source = readFileSync(join(root, sourcePath), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    fileName: sourcePath,
  });
  writeFileSync(
    join(buildDir, outName),
    outputText.replaceAll('"@/lib/constants"', '"./constants.mjs"').replaceAll('"./SlideArt"', '"./SlideArt.mjs"'),
  );
}
compile("src/lib/constants.ts", "constants.mjs");
compile("src/components/carousel/SlideArt.tsx", "SlideArt.mjs");
compile("src/components/carousel/Slide.tsx", "Slide.mjs");

const stamp = `?t=${Date.now()}`;
const constants = await import(pathToFileURL(join(buildDir, "constants.mjs")).href + stamp);
const { Slide } = await import(pathToFileURL(join(buildDir, "Slide.mjs")).href + stamp);
const { ICON_NAMES, COVER_ART_NAMES } = await import(pathToFileURL(join(buildDir, "SlideArt.mjs")).href + stamp);
const { CAROUSEL_WIDTH: W, CAROUSEL_HEIGHT: H, CAROUSEL_TEMPLATES, SLIDE_TYPES, SLIDE_BACKGROUNDS, SITE_NAME } = constants;

const footer = footerArg || SITE_NAME;

// ---------------------------------------------------------------------------
// 2. Read and check the carousels.
// ---------------------------------------------------------------------------
/** Same rule as the dashboard: dark cover and closing slide, lime "why it matters". */
function styleFor(type, index) {
  if (type === "cover" || type === "cta") return "dark";
  if (type === "pakistan") return "brand";
  return index % 2 === 0 ? "mist" : "light";
}

const values = (list) => new Set(list.map((item) => item.value));
const templates = values(CAROUSEL_TEMPLATES);
const slideTypes = values(SLIDE_TYPES);
const backgrounds = values(SLIDE_BACKGROUNDS);

function load(file) {
  const where = `content/carousels/${file}`;
  const data = JSON.parse(readFileSync(join(sourceDir, file), "utf8"));
  const fail = (message) => {
    throw new Error(`${where}: ${message}`);
  };
  if (!data.title) fail("needs a title.");
  if (!templates.has(data.template)) fail(`unknown template "${data.template}".`);
  if (!Array.isArray(data.slides) || data.slides.length < 1) fail("needs at least one slide.");
  if (data.slides.length > 20) fail("Instagram allows up to 20 slides.");
  if ((data.caption ?? "").length > 2200) fail("Instagram captions are limited to 2,200 characters.");
  const slides = data.slides.map((slide, i) => {
    if (!slideTypes.has(slide.slide_type)) fail(`slide ${i + 1} has unknown type "${slide.slide_type}".`);
    if (slide.background_style && !backgrounds.has(slide.background_style)) fail(`slide ${i + 1} has unknown background.`);
    if (!slide.headline?.trim() && !slide.body?.trim()) fail(`slide ${i + 1} has no text.`);
    // Same limits as the dashboard editor.
    if ((slide.headline ?? "").length > 300) fail(`slide ${i + 1}: the headline is over 300 characters.`);
    if ((slide.body ?? "").length > 600) fail(`slide ${i + 1}: the body is over 600 characters.`);
    if (slide.art) {
      const allowed = slide.slide_type === "cover" ? [...COVER_ART_NAMES, ...ICON_NAMES] : ICON_NAMES;
      if (!allowed.includes(slide.art)) fail(`slide ${i + 1}: unknown art "${slide.art}". Choose from: ${allowed.join(", ")}.`);
    }
    return {
      slide_type: slide.slide_type,
      headline: slide.headline ?? "",
      body: slide.body ?? "",
      background_style: slide.background_style ?? styleFor(slide.slide_type, i),
      image_url: slide.image_url ?? null,
      art: slide.art ?? null,
    };
  });
  return { ...data, slides, file };
}

const files = readdirSync(sourceDir)
  .filter((f) => f.endsWith(".json"))
  .filter((f) => !filter || f.toLowerCase().includes(filter))
  .sort();
if (files.length === 0) {
  console.error(filter ? `No carousel in content/carousels matches "${filter}".` : "No carousels found in content/carousels.");
  process.exit(1);
}
const carousels = files.map(load);

// ---------------------------------------------------------------------------
// 3. Turn slides into HTML pages.
// ---------------------------------------------------------------------------
// The two classes below stand in for the site's Tailwind font utilities; the
// rest matches Tailwind's reset closely enough for a slide, which sizes
// everything itself in px.
const HEAD = `<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@200..800&family=Inter:wght@100..900&display=block">
<style>
*,::before,::after{box-sizing:border-box;margin:0;padding:0;border:0 solid}
html{line-height:1.5;-webkit-text-size-adjust:100%;text-rendering:optimizeLegibility}
body{background:#fff;color:#101410;width:${W}px;height:${H}px;overflow:hidden}
.font-sans{font-family:"Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.font-display{font-family:"Bricolage Grotesque","Inter",ui-sans-serif,system-ui,sans-serif}
</style>`;

/**
 * Motion for the videos. Rules for a seamless loop: every animation is
 * infinite, starts and ends in the resting state, and has a period that
 * divides the loop length. The individual `scale`, `rotate` and `translate`
 * properties are animated so a sticker's own tilt (an inline transform) stays.
 */
const beat = (n) => (0.25 + n * 0.32).toFixed(2);
const MOTION = `<style>
@keyframes boing{0%{scale:1}3%{scale:.8}7.5%{scale:1.16}11%{scale:.96}14%,100%{scale:1}}
@keyframes wiggle{0%{rotate:0deg;scale:1}2.5%{rotate:-3.5deg;scale:1.05}6%{rotate:3deg;scale:1.07}9%{rotate:-1.5deg;scale:1.02}12%,100%{rotate:0deg;scale:1}}
@keyframes spin{to{rotate:60deg}}
@keyframes float{from{translate:0 7px}to{translate:0 -11px}}
@keyframes twinkle{from{scale:1;rotate:0deg}to{scale:.5;rotate:45deg}}
@keyframes marquee{from{translate:0 0}to{translate:-16.6667% 0}}
@keyframes marquee-back{from{translate:-16.6667% 0}to{translate:0 0}}
@keyframes nudge{from{translate:0 0}to{translate:9px 0}}
[data-a="pop"],[data-a="grow"]{animation:boing ${LOOP_MS}ms cubic-bezier(.3,0,.3,1) infinite}
[data-a="wipe"]{animation:wiggle ${LOOP_MS}ms ease-in-out infinite}
[data-a="spin"]{animation:spin ${LOOP_MS}ms linear infinite}
[data-a="float"]{animation:float ${LOOP_MS / 2}ms ease-in-out infinite alternate}
[data-a="twinkle"]{animation:twinkle ${LOOP_MS / 4}ms ease-in-out infinite alternate}
[data-a="marquee"]{animation:marquee ${LOOP_MS}ms linear infinite}
[data-a="marquee-back"]{animation:marquee-back ${LOOP_MS}ms linear infinite}
[data-a="nudge"]{animation:nudge ${LOOP_MS / 8}ms ease-in-out infinite alternate}
${Array.from({ length: 12 }, (_, n) => `[data-d="${n}"]{animation-delay:${beat(n)}s}[data-a="float"][data-d="${n}"]{animation-delay:-${(n * 0.7).toFixed(1)}s}`).join("\n")}
[data-a="twinkle"]:nth-of-type(even){animation-delay:-${LOOP_MS / 8}ms}
</style>`;

const slideHtml = (carousel, i) =>
  renderToStaticMarkup(
    createElement(Slide, { slide: carousel.slides[i], index: i, total: carousel.slides.length, template: carousel.template, footer }),
  );

const slidePage = (carousel, i, motion) =>
  `<!doctype html><html><head>${HEAD}${motion ? MOTION : ""}</head><body>${slideHtml(carousel, i)}</body></html>`;

/**
 * Runs in the page. Reports whether the fonts loaded and whether any text
 * spills out of its box (the slide clips overflow, so a spill would otherwise
 * be cut off silently). Decorative shapes are allowed to hang off the edge.
 */
const CHECK = `(async () => {
  document.body.offsetHeight;
  await document.fonts.ready;
  const report = {
    fonts: document.fonts.check('800 40px "Bricolage Grotesque"') && document.fonts.check('500 40px "Inter"'),
    overflow: false,
  };
  const slide = document.body.firstElementChild.getBoundingClientRect();
  for (const box of document.querySelectorAll("[data-fit]")) {
    const outer = box.getBoundingClientRect();
    for (const child of box.children) {
      const inner = child.getBoundingClientRect();
      if (inner.height === 0) continue;
      if (inner.top < outer.top - 1 || inner.bottom > outer.bottom + 1) report.overflow = true;
    }
    for (const el of box.querySelectorAll("*")) {
      if (el.closest("[data-decor]")) continue;
      const inner = el.getBoundingClientRect();
      if (inner.width && (inner.right > slide.right - 30 || inner.left < slide.left + 30)) report.overflow = true;
    }
  }
  return report;
})()`;

// ---------------------------------------------------------------------------
// 4. Headless Chrome, driven over the DevTools pipe (no extra packages).
// ---------------------------------------------------------------------------
function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ].filter(Boolean);
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error("Google Chrome was not found. Install it, or set CHROME_PATH to a Chrome or Chromium binary.");
  return found;
}

const work = mkdtempSync(join(tmpdir(), "carousel-export-"));

function startChrome() {
  const child = spawn(
    findChrome(),
    [
      "--headless=new",
      "--remote-debugging-pipe",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--force-device-scale-factor=1",
      `--user-data-dir=${join(work, "profile")}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
  );
  let nextId = 1;
  let buffered = "";
  const pending = new Map();
  const listeners = new Set();
  child.stdio[4].setEncoding("utf8");
  child.stdio[4].on("data", (chunk) => {
    buffered += chunk;
    let end;
    while ((end = buffered.indexOf("\0")) !== -1) {
      const message = JSON.parse(buffered.slice(0, end));
      buffered = buffered.slice(end + 1);
      if (message.id && pending.has(message.id)) {
        const { resolve, reject, method } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) reject(new Error(`${method}: ${message.error.message}`));
        else resolve(message.result);
      } else for (const listener of listeners) listener(message);
    }
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject, method });
      child.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + "\0");
    });

  async function newTab() {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const call = (method, params) => send(method, params, sessionId);
    await call("Page.enable");
    await call("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    const evaluate = async (expression) => {
      const { result, exceptionDetails } = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    };
    return {
      evaluate,
      async open(file) {
        const loaded = new Promise((resolve) => {
          const listener = (message) => {
            if (message.sessionId === sessionId && message.method === "Page.loadEventFired") {
              listeners.delete(listener);
              resolve();
            }
          };
          listeners.add(listener);
        });
        await call("Page.navigate", { url: pathToFileURL(file).href });
        await loaded;
        return evaluate(CHECK);
      },
      async shoot(path, fast = false) {
        const { data } = await call("Page.captureScreenshot", {
          format: "png",
          optimizeForSpeed: fast,
          clip: { x: 0, y: 0, width: W, height: H, scale: 1 },
        });
        writeFileSync(path, Buffer.from(data, "base64"));
      },
    };
  }
  const close = () =>
    new Promise((resolve) => {
      child.once("exit", resolve);
      child.kill();
    });
  return { newTab, close };
}

/** Reads the pixel size straight from the PNG header. */
function pngSize(path) {
  const header = readFileSync(path).subarray(0, 24);
  if (header.toString("latin1", 1, 4) !== "PNG") throw new Error(`${path} is not a PNG file.`);
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

// ---------------------------------------------------------------------------
// 5. Video encoder: ffmpeg if present, else the Mac's own (compiled once).
// ---------------------------------------------------------------------------
async function findEncoder() {
  try {
    await run("ffmpeg", ["-version"]);
    return (frames, out) =>
      run("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(frames, "f-%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-movflags", "+faststart", out]);
  } catch {
    /* not installed */
  }
  if (process.platform !== "darwin") return null;
  const source = join(root, "scripts", "carousel-video.swift");
  const binary = join(buildDir, "encode");
  try {
    if (!existsSync(binary) || statSync(binary).mtimeMs < statSync(source).mtimeMs) {
      console.log("Preparing the video encoder (first run only)...");
      await run("swiftc", ["-O", "-swift-version", "5", source, "-o", binary]);
    }
  } catch (error) {
    console.error(`The Mac video encoder could not be built: ${String(error.stderr || error.message).trim().split("\n")[0]}`);
    return null;
  }
  return (frames, out) => run(binary, [frames, String(FPS), out]);
}

const safeName = (text) => text.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 90);

// ---------------------------------------------------------------------------
// 6. Export.
// ---------------------------------------------------------------------------
const problems = [];
const encode = wantVideo ? await findEncoder() : null;
if (wantVideo && !encode) problems.push("No video encoder was found (install ffmpeg), so only the still slides were made.");
const chrome = startChrome();
let videoCount = 0;

try {
  const tabs = await Promise.all(Array.from({ length: TABS }, () => chrome.newTab()));

  for (const carousel of carousels) {
    const number = carousel.file.match(/^(\d+)/)?.[1];
    const folderName = safeName(`${number ? `${number} - ` : ""}${carousel.title}`);
    const folder = join(outputDir, folderName);
    mkdirSync(folder, { recursive: true });
    // Replace this carousel's earlier slides so a shorter version leaves no strays.
    for (const old of readdirSync(folder)) if (/^slide-\d+\.(png|mp4)(\.sb-.*)?$/.test(old)) rmSync(join(folder, old));

    const queue = carousel.slides.map((_, i) => i);
    await Promise.all(
      tabs.map(async (tab, t) => {
        while (queue.length) {
          const i = queue.shift();
          const name = `slide-${String(i + 1).padStart(2, "0")}`;
          const page = join(work, `tab${t}.html`);

          // Still slide.
          writeFileSync(page, slidePage(carousel, i, false));
          const report = await tab.open(page);
          if (!report.fonts) problems.push(`${folderName}: the brand fonts did not load on slide ${i + 1}.`);
          if (report.overflow) problems.push(`${folderName}: the text on slide ${i + 1} does not fit. Shorten it.`);
          const png = join(folder, `${name}.png`);
          await tab.shoot(png);
          const size = pngSize(png);
          if (size.width !== W || size.height !== H) {
            problems.push(`${folderName}: slide ${i + 1} came out ${size.width} x ${size.height}, not ${W} x ${H}.`);
          }

          // Moving slide: step through one loop, a frame at a time.
          if (encode) {
            const frames = join(work, `frames${t}`);
            rmSync(frames, { recursive: true, force: true });
            mkdirSync(frames);
            writeFileSync(page, slidePage(carousel, i, true));
            await tab.open(page);
            await tab.evaluate(`window.__motion = document.getAnimations(); for (const a of __motion) a.pause(); __motion.length`);
            const count = Math.round((LOOP_MS / 1000) * FPS);
            for (let f = 0; f < count; f++) {
              await tab.evaluate(`for (const a of __motion) a.currentTime = ${(f * 1000) / FPS}; 0`);
              await tab.shoot(join(frames, `f-${String(f + 1).padStart(4, "0")}.png`), true);
            }
            // Encoded on the local disk first: the encoder leaves temporary files beside its output.
            const video = join(work, `video${t}.mp4`);
            await encode(frames, video);
            copyFileSync(video, join(folder, `${name}.mp4`));
            videoCount++;
          }
        }
      }),
    );

    writeFileSync(join(folder, "caption.txt"), [carousel.caption, carousel.hashtags].filter(Boolean).join("\n\n") + "\n");
    console.log(`${folderName}: ${carousel.slides.length} slides${encode ? " + videos" : ""}`);
  }
} finally {
  await chrome.close();
  // Chrome can still be letting go of its profile folder for a moment.
  rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}

if (problems.length) {
  console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"} found:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log(
  `\nSaved in "Instagram Carousels". Every still is ${W} x ${H} px and the brand fonts loaded.` +
    (videoCount ? ` ${videoCount} looping videos made (${LOOP_MS / 1000} seconds, ${FPS} frames a second).` : ""),
);
