import type { CSSProperties, ReactNode } from "react";
import {
  CAROUSEL_HEIGHT,
  CAROUSEL_TEMPLATES,
  CAROUSEL_WIDTH,
  type CarouselTemplate,
  type SlideBackground,
  type SlideType,
} from "@/lib/constants";
import { CoverArt, Icon, IconSticker, NumberSticker, Ring, Sparkle, Tape, type Tone } from "./SlideArt";

/**
 * One Instagram carousel slide, drawn at its real export size
 * (1080 x 1350 px, 4:5). The editor shows it scaled down with a CSS transform
 * and the exporter rasterises this same element, so what you preview is what
 * you download.
 *
 * The look is the site's "Signal" palette turned up for a young audience:
 * very large headlines, highlighter marks, stickers, tape and rounded tiles.
 *
 * Writing conventions the slide understands (all optional):
 *   - `*words*` in a headline or body puts a highlighter mark behind them.
 *   - A point headline that starts "1. " shows the number as a sticker.
 *   - Body lines that start "+ ", "- " or "x " become pills with a tick, a
 *     dot or a cross.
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
  /**
   * Optional drawing: an illustration name on a cover ("rate-card", "email",
   * "five-ways", "cpm-rpm") or an icon name on any other slide. Not stored by
   * the dashboard yet, which falls back to a default for each slide type.
   */
  art?: string | null;
};

const PALETTE: Record<SlideBackground, Tone> = {
  light: { bg: "#ffffff", fg: "#101410", muted: "#4a4f49", tile: "#f1f0ea", tileFg: "#101410", pop: "#c8f03c", popFg: "#101410", alt: "#0c3b2a", altFg: "#c8f03c", line: "#dcdad0" },
  mist: { bg: "#f1f0ea", fg: "#101410", muted: "#4a4f49", tile: "#ffffff", tileFg: "#101410", pop: "#c8f03c", popFg: "#101410", alt: "#0c3b2a", altFg: "#c8f03c", line: "#d6d4c8" },
  dark: { bg: "#0c3b2a", fg: "#efffe0", muted: "#a9c9b4", tile: "#145039", tileFg: "#efffe0", pop: "#c8f03c", popFg: "#101410", alt: "#efffe0", altFg: "#0c3b2a", line: "#2b5a45" },
  brand: { bg: "#c8f03c", fg: "#101410", muted: "#3d4a12", tile: "#101410", tileFg: "#efffe0", pop: "#0c3b2a", popFg: "#c8f03c", alt: "#ffffff", altFg: "#101410", line: "#a5cc24" },
};

// Fonts are applied with the font-display / font-sans classes, NOT inline
// `fontFamily: var(...)` styles. The exporter decides which web fonts to embed
// by reading each element's font family; an inline CSS variable hides the real
// family name from it and the PNG silently falls back to system fonts.
const DISPLAY = "font-display";
const SANS = "font-sans";
const PAD = 72;

const TYPE_LABELS: Partial<Record<SlideType, string>> = {
  context: "Quick context",
  pakistan: "Why it matters in Pakistan",
  cta: "The takeaway",
  stat: "By the numbers",
  quote: "In their words",
};

/** Sticker shown when a slide names no drawing of its own. */
const TYPE_ICONS: Partial<Record<SlideType, string>> = {
  context: "eye",
  point: "sparkle",
  pakistan: "pk",
  stat: "chart",
  quote: "chat",
};

/** Words on the cover seal. */
const SEALS: Record<CarouselTemplate, string> = {
  breaking_news: "Just in",
  key_takeaways: "Explained",
  interview_breakdown: "Interview",
  case_study: "Case study",
  practical_guide: "How to",
  stats_research: "The data",
};

const plain = (text: string) => text.replace(/\*/g, "");

function headlineSize(text: string, type: SlideType): number {
  const n = plain(text).length;
  if (type === "cover") return n <= 28 ? 138 : n <= 44 ? 120 : n <= 62 ? 104 : n <= 90 ? 88 : n <= 130 ? 74 : 62;
  if (type === "stat") return n <= 6 ? 230 : n <= 10 ? 164 : n <= 16 ? 124 : n <= 24 ? 100 : 82;
  if (type === "quote") return n <= 60 ? 84 : n <= 110 ? 70 : n <= 180 ? 58 : 48;
  return n <= 16 ? 132 : n <= 26 ? 114 : n <= 40 ? 98 : n <= 60 ? 84 : n <= 100 ? 70 : n <= 150 ? 58 : 50;
}

function bodySize(text: string): number {
  const n = plain(text).length;
  return n <= 70 ? 48 : n <= 130 ? 43 : n <= 210 ? 38 : n <= 320 ? 34 : n <= 440 ? 30 : 27;
}

/** Text with `*marked*` words drawn on a highlighter block. */
function rich(text: string, tone: Tone, order: number): ReactNode[] {
  return text.split(/\*([^*\n]+)\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span
        key={i}
        data-a="wipe"
        data-d={order + 2}
        data-mark=""
        style={{
          display: "inline-block",
          background: tone.pop,
          color: tone.popFg,
          padding: "0.02em 0.16em 0.06em",
          margin: "0.03em -0.05em",
          borderRadius: "0.16em",
          whiteSpace: "nowrap",
          transform: `rotate(${i % 4 === 1 ? -1.6 : 1.2}deg)`,
        }}
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

type Chip = { kind: "yes" | "no" | "dot"; text: string };

/** Splits a body into ordinary text and pill lines ("+ ", "- ", "x "). */
function parseBody(body: string): { text: string; chips: Chip[] } {
  const text: string[] = [];
  const chips: Chip[] = [];
  for (const line of body.split("\n")) {
    const match = line.match(/^\s*([+\-x])\s+(\S.*)$/);
    if (match) chips.push({ kind: match[1] === "+" ? "yes" : match[1] === "x" ? "no" : "dot", text: match[2].trim() });
    else text.push(line);
  }
  return { text: text.join("\n").trim(), chips };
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
  const tone = PALETTE[slide.background_style] ?? PALETTE.light;
  const type = slide.slide_type;
  const isCover = type === "cover";
  const isCta = type === "cta";
  const isLast = index === total - 1;
  const hasImage = Boolean(slide.image_url);
  const kicker = CAROUSEL_TEMPLATES.find((t) => t.value === template)?.kicker ?? "Creator Economy";
  const label = isCover ? kicker : (TYPE_LABELS[type] ?? "");

  // "1. Your audience" on a point slide: the number becomes a sticker.
  const numbered = type === "point" ? slide.headline.match(/^\s*(\d{1,2})[.)]\s+(\S[\s\S]*)$/) : null;
  const headline = numbered ? numbered[2] : slide.headline;
  const { text: bodyText, chips } = parseBody(slide.body);
  const icon = slide.art || TYPE_ICONS[type] || "";
  // Top-anchored slides keep the upper part free for a picture or tape.
  const anchoredLow = (isCover || isCta) && !hasImage;
  const showStickers = !isCover && !isCta && !hasImage && Boolean(numbered || icon);

  const root: CSSProperties = {
    width: CAROUSEL_WIDTH,
    height: CAROUSEL_HEIGHT,
    background: tone.bg,
    color: tone.fg,
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    WebkitFontSmoothing: "antialiased",
  };

  const pill = (bg: string, fg: string, extra?: CSSProperties): CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    background: bg,
    color: fg,
    borderRadius: 999,
    fontWeight: 800,
    lineHeight: 1,
    whiteSpace: "nowrap",
    ...extra,
  });

  return (
    <div className={SANS} style={root}>
      {/* Shapes behind the text. */}
      {!hasImage && (
        <div data-decor="" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {numbered && (
            <div
              data-a="float"
              className={DISPLAY}
              style={{
                position: "absolute",
                right: -24,
                top: 132,
                fontSize: 470,
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: -20,
                color: "transparent",
                WebkitTextStroke: `5px ${tone.line}`,
              }}
            >
              {numbered[1].padStart(2, "0")}
            </div>
          )}
          {type === "point" && !numbered && <Ring size={420} color={tone.tile} style={{ right: -150, top: 120 }} />}
          {type === "context" && <Ring size={460} color={tone.tile} thickness={56} style={{ right: -170, top: 90 }} />}
          {type === "stat" && <Ring size={520} color={tone.tile} thickness={60} style={{ right: -210, bottom: 120 }} />}
          {type === "quote" && <Ring size={420} color={tone.tile} style={{ right: -150, top: 120 }} />}
          {type === "pakistan" && <Ring size={560} color={tone.line} thickness={64} style={{ right: -230, bottom: 40 }} />}
          {isCover && <div style={{ position: "absolute", right: -260, top: -300, width: 860, height: 860, borderRadius: 860, background: tone.tile }} />}
          {isCta && (
            <>
              <Tape words={["Save it", "Share it", "Send to a creator"]} bg={tone.pop} color={tone.popFg} rotate={-5} top={176} />
              <Tape words={["Follow for more", "Made for Pakistan"]} bg={tone.alt} color={tone.altFg} rotate={4} top={332} reverse />
            </>
          )}
          {!isCover && !isCta && !numbered && (
            <>
              <Sparkle size={52} color={type === "pakistan" ? tone.pop : tone.alt} style={{ right: 96, top: index % 2 === 0 ? 196 : 250 }} />
              <Sparkle size={30} color={tone.pop === tone.bg ? tone.alt : tone.pop} style={{ right: 176, top: index % 2 === 0 ? 268 : 190 }} />
            </>
          )}
        </div>
      )}

      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={slide.image_url!}
          alt=""
          crossOrigin="anonymous"
          style={{
            width: CAROUSEL_WIDTH - 80,
            height: 470,
            margin: "40px 40px 0",
            borderRadius: 48,
            objectFit: "cover",
            display: "block",
            flexShrink: 0,
            position: "relative",
          }}
        />
      )}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: `${hasImage ? 40 : 60}px ${PAD}px 52px`,
          minHeight: 0,
          position: "relative",
        }}
      >
        {/* Top row: name and slide counter */}
        {!hasImage && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ width: 22, height: 22, borderRadius: 22, background: tone.pop, display: "block" }} />
              <span className={DISPLAY} style={{ fontSize: 31, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1 }}>
                Pakistan Creator Economy
              </span>
            </div>
            <span
              style={pill("transparent", tone.fg, {
                border: `3px solid ${tone.fg}`,
                padding: "9px 20px",
                fontSize: 24,
                letterSpacing: 0.5,
                fontVariantNumeric: "tabular-nums",
              })}
            >
              {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </span>
          </div>
        )}

        {/* Main content */}
        <div
          data-fit=""
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: anchoredLow ? "flex-end" : "center",
            paddingTop: 34,
            paddingBottom: 34,
            minHeight: 0,
          }}
        >
          {isCover && !hasImage && (
            <div data-decor="" style={{ flex: 1, minHeight: 300, position: "relative", marginBottom: 30 }}>
              <CoverArt name={slide.art} tone={tone} seal={SEALS[template] ?? "New"} />
            </div>
          )}
          {isCta && !hasImage && <div style={{ flex: 1, minHeight: 250 }} />}

          {showStickers && (
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 34, flexShrink: 0 }}>
              {numbered ? (
                <NumberSticker value={numbered[1]} size={148} bg={tone.pop} fg={tone.popFg} />
              ) : (
                <IconSticker icon={icon} size={148} bg={tone.pop} fg={tone.popFg} rotate={-8} />
              )}
              {numbered && slide.art && <IconSticker icon={slide.art} size={112} bg={tone.alt} fg={tone.altFg} rotate={9} order={1} />}
            </div>
          )}

          {label && (
            <div data-a="rise" data-d={1} style={{ marginBottom: 26, flexShrink: 0 }}>
              <span
                style={pill(tone.fg, tone.bg, {
                  padding: "13px 24px 13px 20px",
                  fontSize: 23,
                  letterSpacing: 2.4,
                  textTransform: "uppercase",
                })}
              >
                <span style={{ width: 14, height: 14, borderRadius: 14, background: tone.popFg === tone.fg ? tone.pop : tone.bg, display: "block" }} />
                {label}
              </span>
            </div>
          )}

          {type === "quote" && (
            <div className={DISPLAY} style={{ fontSize: 220, lineHeight: 0.7, fontWeight: 800, color: tone.alt, height: 96, marginBottom: 20 }}>
              “
            </div>
          )}

          {headline && (
            <div
              data-a="rise"
              data-d={2}
              className={DISPLAY}
              style={{
                fontSize: headlineSize(headline, type),
                lineHeight: type === "quote" ? 1.1 : 0.98,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                color: tone.fg,
                overflowWrap: "break-word",
                flexShrink: 0,
              }}
            >
              {type === "stat" ? rich(`*${plain(headline)}*`, tone, 1) : rich(headline, tone, 2)}
            </div>
          )}

          {bodyText &&
            (isCover || isCta || chips.length > 0 ? (
              <div
                data-a="rise"
                data-d={3}
                style={{
                  marginTop: headline ? 30 : 0,
                  fontSize: isCover ? (plain(bodyText).length <= 110 ? 42 : 36) : Math.min(bodySize(bodyText), 42),
                  lineHeight: 1.34,
                  fontWeight: 500,
                  color: isCover || isCta ? tone.muted : tone.fg,
                  whiteSpace: "pre-line",
                  overflowWrap: "break-word",
                  flexShrink: 0,
                }}
              >
                {rich(bodyText, tone, 3)}
              </div>
            ) : (
              <div
                data-a="rise"
                data-d={3}
                style={{
                  marginTop: headline ? 36 : 0,
                  background: tone.tile,
                  color: tone.tileFg,
                  borderRadius: 44,
                  padding: "38px 44px 42px",
                  fontSize: bodySize(bodyText),
                  lineHeight: 1.36,
                  fontWeight: 500,
                  whiteSpace: "pre-line",
                  overflowWrap: "break-word",
                  flexShrink: 0,
                }}
              >
                {rich(bodyText, { ...tone, pop: tone.tile === tone.pop ? tone.alt : tone.pop }, 3)}
              </div>
            ))}

          {chips.length > 0 && (
            <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 16, flexShrink: 0 }}>
              {chips.map((chip, i) => (
                <span
                  key={i}
                  data-a="pop"
                  data-d={4 + i}
                  style={pill(tone.tile, tone.tileFg, {
                    padding: "14px 30px 14px 14px",
                    fontSize: chips.length > 4 ? 32 : 36,
                    fontWeight: 700,
                    gap: 16,
                    transform: `rotate(${[-1.5, 1, -0.6, 1.4, -1][i % 5]}deg)`,
                  })}
                >
                  <span
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 52,
                      background: chip.kind === "no" ? tone.tileFg : tone.pop === tone.tile ? tone.alt : tone.pop,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      name={chip.kind === "yes" ? "check" : chip.kind === "no" ? "x" : "arrow"}
                      size={30}
                      color={chip.kind === "no" ? tone.tile : tone.pop === tone.tile ? tone.altFg : tone.popFg}
                    />
                  </span>
                  {chip.text}
                </span>
              ))}
            </div>
          )}

          {isCta && (
            <>
              <div style={{ marginTop: 36, display: "flex", gap: 14, flexShrink: 0 }}>
                {(
                  [
                    ["bookmark", "Save"],
                    ["send", "Share"],
                    ["plus", "Follow"],
                  ] as const
                ).map(([name, text], i) => (
                  <span key={name} data-a="pop" data-d={4 + i} style={pill(tone.tile, tone.tileFg, { padding: "12px 28px 12px 12px", fontSize: 32, gap: 14 })}>
                    <span style={{ width: 54, height: 54, borderRadius: 54, background: tone.pop, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={name} size={30} color={tone.popFg} />
                    </span>
                    {text}
                  </span>
                ))}
              </div>
              <div data-a="rise" data-d={7} style={{ marginTop: 22, flexShrink: 0 }}>
                <span style={pill(tone.pop, tone.popFg, { padding: "24px 36px", fontSize: 34, gap: 16 })}>
                  Read the full story · link in bio
                  <Icon name="arrow" size={34} color={tone.popFg} />
                </span>
              </div>
            </>
          )}
        </div>

        {/* Footer: where you are in the carousel, who made it, what to do next */}
        <div style={{ flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} style={{ flex: 1, height: 10, borderRadius: 10, background: i < index ? tone.fg : tone.line, display: "block", overflow: "hidden" }}>
                {i === index && <span data-a="fill" style={{ display: "block", width: "100%", height: "100%", borderRadius: 10, background: tone.pop === tone.bg ? tone.alt : tone.pop }} />}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, fontWeight: 700, color: tone.muted }}>
            <span>{footer}</span>
            {isCta ? (
              <span />
            ) : isLast ? (
              <span style={pill(tone.tile, tone.tileFg, { padding: "14px 26px", fontSize: 26 })}>
                <Icon name="bookmark" size={26} color={tone.tileFg} />
                Save for later
              </span>
            ) : (
              <span style={pill(tone.fg, tone.bg, { padding: "14px 22px 14px 28px", fontSize: 26 })}>
                Swipe
                <span data-a="nudge" style={{ display: "block" }}>
                  <Icon name="arrow" size={28} color={tone.bg} />
                </span>
              </span>
            )}
          </div>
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
