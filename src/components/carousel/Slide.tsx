import type { CSSProperties } from "react";
import {
  CAROUSEL_HEIGHT,
  CAROUSEL_TEMPLATES,
  CAROUSEL_WIDTH,
  type CarouselTemplate,
  type SlideBackground,
  type SlideType,
} from "@/lib/constants";

/**
 * One Instagram carousel slide, drawn at its real export size
 * (1080 x 1350 px, 4:5). The editor shows it scaled down with a CSS transform
 * and the exporter rasterises this same element, so what you preview is what
 * you download.
 *
 * Everything is sized in px with inline styles on purpose: nothing here may
 * depend on the surrounding page's layout or font size.
 */

export type SlideData = {
  slide_type: SlideType;
  headline: string;
  body: string;
  background_style: SlideBackground;
  image_url: string | null;
};

const PALETTE: Record<SlideBackground, { bg: string; fg: string; muted: string; accent: string; rule: string }> = {
  light: { bg: "#ffffff", fg: "#101410", muted: "#4a4f49", accent: "#0e7a43", rule: "#dcdad0" },
  mist: { bg: "#f1f0ea", fg: "#101410", muted: "#4a4f49", accent: "#0e7a43", rule: "#cfcdc2" },
  dark: { bg: "#0c3b2a", fg: "#efffe0", muted: "#a9c9b4", accent: "#c8f03c", rule: "#2b5a45" },
  brand: { bg: "#c8f03c", fg: "#101410", muted: "#3d4a12", accent: "#0c3b2a", rule: "#a5cc24" },
};

// Fonts are applied with the font-display / font-sans classes, NOT inline
// `fontFamily: var(...)` styles. The exporter decides which web fonts to embed
// by reading each element's font family; an inline CSS variable hides the real
// family name from it and the PNG silently falls back to system fonts.
const SERIF = "font-display";
const SANS = "font-sans";
const PAD = 88;

const TYPE_LABELS: Partial<Record<SlideType, string>> = {
  context: "The context",
  pakistan: "Why it matters in Pakistan",
  cta: "The takeaway",
  stat: "By the numbers",
};

function headlineSize(text: string, type: SlideType): number {
  const n = text.length;
  if (type === "cover") return n <= 36 ? 124 : n <= 60 ? 104 : n <= 90 ? 88 : n <= 130 ? 74 : 62;
  if (type === "stat") return n <= 8 ? 260 : n <= 14 ? 190 : n <= 24 ? 130 : 96;
  if (type === "quote") return n <= 80 ? 76 : n <= 140 ? 64 : n <= 220 ? 54 : 46;
  return n <= 36 ? 92 : n <= 60 ? 80 : n <= 100 ? 68 : n <= 150 ? 58 : 50;
}

function bodySize(text: string, type: SlideType): number {
  const n = text.length;
  if (type === "cover") return n <= 120 ? 42 : 36;
  return n <= 120 ? 46 : n <= 220 ? 40 : n <= 340 ? 35 : 30;
}

export function Slide({
  slide,
  index,
  total,
  template,
  footer,
}: {
  slide: SlideData;
  /** Zero-based position in the carousel. */
  index: number;
  total: number;
  template: CarouselTemplate;
  /** Handle or site address shown bottom-left, e.g. "@pakistancreatoreconomy". */
  footer: string;
}) {
  const c = PALETTE[slide.background_style] ?? PALETTE.light;
  const type = slide.slide_type;
  const isCover = type === "cover";
  const isLast = index === total - 1;
  const kicker = isCover
    ? (CAROUSEL_TEMPLATES.find((t) => t.value === template)?.kicker ?? "Creator Economy")
    : (TYPE_LABELS[type] ?? "");
  // Number the "point" slides by their own order, not their slide position.
  const hasImage = Boolean(slide.image_url);

  const root: CSSProperties = {
    width: CAROUSEL_WIDTH,
    height: CAROUSEL_HEIGHT,
    background: c.bg,
    color: c.fg,
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    WebkitFontSmoothing: "antialiased",
  };

  return (
    <div className={SANS} style={root}>
      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={slide.image_url!}
          alt=""
          crossOrigin="anonymous"
          style={{ width: CAROUSEL_WIDTH, height: 520, objectFit: "cover", display: "block", flexShrink: 0 }}
        />
      )}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: `${hasImage ? 56 : PAD}px ${PAD}px ${PAD - 24}px`,
          minHeight: 0,
        }}
      >
        {/* Top row: wordmark and slide counter */}
        {!hasImage && (
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase", color: c.accent }}>
                Pakistan
              </span>
              <span className={SERIF} style={{ fontSize: 38, fontWeight: 600, letterSpacing: -0.6, marginTop: 8 }}>
                Creator Economy
              </span>
            </div>
            <span style={{ fontSize: 24, fontWeight: 600, color: c.muted, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        )}

        {/* Main content, vertically centred in the remaining space */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: isCover && !hasImage ? "flex-end" : "center",
            paddingTop: 40,
            paddingBottom: isCover ? 24 : 40,
            minHeight: 0,
          }}
        >
          {kicker && (
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 34 }}>
              <span style={{ width: 56, height: 6, background: c.accent, display: "block" }} />
              <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: c.accent }}>
                {kicker}
              </span>
            </div>
          )}

          {type === "quote" && (
            <div className={SERIF} style={{ fontSize: 200, lineHeight: 0.7, color: c.accent, height: 96, marginBottom: 20 }}>“</div>
          )}

          {slide.headline && (
            <div
              className={type === "stat" ? SANS : SERIF}
              style={{
                fontSize: headlineSize(slide.headline, type),
                lineHeight: type === "stat" ? 1 : type === "quote" ? 1.22 : 1.06,
                fontWeight: type === "stat" ? 800 : 600,
                fontStyle: type === "quote" ? "italic" : "normal",
                letterSpacing: type === "stat" ? -6 : -1.6,
                color: type === "stat" ? c.accent : c.fg,
                overflowWrap: "break-word",
              }}
            >
              {slide.headline}
            </div>
          )}

          {slide.body && (
            <div
              style={{
                marginTop: slide.headline ? 38 : 0,
                fontSize: bodySize(slide.body, type),
                lineHeight: 1.42,
                fontWeight: 400,
                color: isCover ? c.muted : c.fg,
                whiteSpace: "pre-line",
                overflowWrap: "break-word",
                ...(type === "pakistan" ? { borderLeft: `8px solid ${c.accent}`, paddingLeft: 32 } : {}),
              }}
            >
              {slide.body}
            </div>
          )}

          {type === "cta" && (
            <div
              style={{
                marginTop: 56,
                alignSelf: "flex-start",
                border: `3px solid ${c.fg}`,
                padding: "22px 34px",
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: 0.4,
              }}
            >
              Read the full story · link in bio
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            flexShrink: 0,
            borderTop: `2px solid ${c.rule}`,
            paddingTop: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 25,
            fontWeight: 600,
            color: c.muted,
          }}
        >
          <span>{footer}</span>
          <span style={{ color: isLast ? c.muted : c.accent, letterSpacing: 0.5 }}>
            {isLast ? "Save · Share" : "Swipe →"}
          </span>
        </div>
      </div>
    </div>
  );
}

/** A slide scaled down to `width` px for previews and thumbnails. */
export function ScaledSlide({ width, ...props }: Parameters<typeof Slide>[0] & { width: number }) {
  const scale = width / CAROUSEL_WIDTH;
  return (
    <div style={{ width, height: CAROUSEL_HEIGHT * scale, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: CAROUSEL_WIDTH, height: CAROUSEL_HEIGHT }}>
        <Slide {...props} />
      </div>
    </div>
  );
}
