import { getFontEmbedCSS, toBlob } from "html-to-image";
import JSZip from "jszip";
import { CAROUSEL_HEIGHT, CAROUSEL_WIDTH } from "../constants";

/**
 * Browser-side export of carousel slides to PNG.
 *
 * Each slide is a real DOM element drawn at 1080 x 1350 px. html-to-image
 * serialises it into an SVG foreignObject with the page's web fonts embedded,
 * then rasterises that to a canvas. Every exported file is decoded again and
 * its pixel size checked, so a wrong-sized image is reported, never silently
 * downloaded.
 */

export type ExportedSlide = { name: string; blob: Blob; width: number; height: number };

async function measure(blob: Blob): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(blob);
  const size = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return size;
}

/** Wait for web fonts and any slide images so nothing is captured half-loaded. */
async function settle(nodes: HTMLElement[]) {
  await document.fonts.ready;
  const images = nodes.flatMap((node) => Array.from(node.querySelectorAll("img")));
  await Promise.all(
    images.map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
    ),
  );
}

export async function exportSlides(
  nodes: HTMLElement[],
  baseName: string,
  onProgress?: (done: number, total: number) => void,
): Promise<ExportedSlide[]> {
  if (nodes.length === 0) throw new Error("There are no slides to export.");
  await settle(nodes);

  // Embed the fonts once and reuse them for every slide.
  const fontEmbedCSS = await getFontEmbedCSS(nodes[0]);
  const options = {
    width: CAROUSEL_WIDTH,
    height: CAROUSEL_HEIGHT,
    canvasWidth: CAROUSEL_WIDTH,
    canvasHeight: CAROUSEL_HEIGHT,
    pixelRatio: 1,
    fontEmbedCSS,
    cacheBust: true,
  };

  // Safari can paint the first capture before embedded fonts decode; one
  // throwaway render makes the real ones reliable.
  await toBlob(nodes[0], options).catch(() => null);

  const results: ExportedSlide[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const blob = await toBlob(nodes[i], options);
    if (!blob) throw new Error(`Slide ${i + 1} could not be rendered.`);
    const { width, height } = await measure(blob);
    if (width !== CAROUSEL_WIDTH || height !== CAROUSEL_HEIGHT) {
      throw new Error(
        `Slide ${i + 1} rendered at ${width} x ${height}px, not ${CAROUSEL_WIDTH} x ${CAROUSEL_HEIGHT}px. Nothing was downloaded.`,
      );
    }
    results.push({ name: `${baseName}-${String(i + 1).padStart(2, "0")}.png`, blob, width, height });
    onProgress?.(i + 1, nodes.length);
  }
  return results;
}

export async function zipSlides(slides: ExportedSlide[]): Promise<Blob> {
  const zip = new JSZip();
  for (const slide of slides) zip.file(slide.name, slide.blob);
  return zip.generateAsync({ type: "blob" });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser time to start the download before releasing the URL.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
