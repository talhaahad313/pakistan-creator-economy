import type { CSSProperties, ReactNode } from "react";

/**
 * Drawn elements for carousel slides: stickers, icons, shapes and the small
 * illustrations on covers. Everything is plain HTML and inline SVG in the
 * brand colours, so a slide looks finished without a photo and exports
 * cleanly to PNG.
 *
 * `data-a` / `data-d` attributes name an animation and its order. They do
 * nothing in the dashboard; the video export (scripts/carousel-export.mjs)
 * attaches the motion to them.
 */

/** The colours one slide background works with. */
export type Tone = {
  bg: string;
  fg: string;
  muted: string;
  /** Card surface and the text on it. */
  tile: string;
  tileFg: string;
  /** Loud accent for stickers and highlighter marks, and the text on it. */
  pop: string;
  popFg: string;
  /** Second sticker colour. */
  alt: string;
  altFg: string;
  line: string;
};

const INK = "#101410";
const FOREST = "#0c3b2a";
const LIME = "#c8f03c";
const MINT = "#efffe0";
const WHITE = "#ffffff";
const MIST = "#e9e7de";
const RULE = "#dcdad0";

// ---------------------------------------------------------------------------
// Icons: 24 x 24, drawn with a round 2.4px stroke.
// ---------------------------------------------------------------------------
const ICONS: Record<string, ReactNode> = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  bookmark: <path d="M7 4h10v16l-5-4-5 4z" />,
  send: <path d="M21 3L10 14M21 3l-6.5 18-4-7.5L3 9.5z" />,
  chat: <path d="M4 5h16v11H10l-5 4v-4H4z" />,
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  tag: (
    <>
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.6" cy="8.6" r="1.2" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
    </>
  ),
  mail: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  play: <path d="M8 5l11 7-11 7z" />,
  heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  bag: (
    <>
      <path d="M5 8h14l-1 12H6z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  briefcase: (
    <>
      <path d="M3 8h18v11H3z" />
      <path d="M9 8V5h6v3" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4l10 4V6z" />
      <path d="M17 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M7 15v4h3v-3" />
    </>
  ),
  chart: <path d="M5 20V11M11 20V4M17 20v-6M2.5 20h19" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  calendar: (
    <>
      <path d="M4 6h16v14H4z" />
      <path d="M4 10.5h16M8 3v4M16 3v4" />
    </>
  ),
  idea: (
    <>
      <path d="M9.5 18h5M10.5 21h3" />
      <path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />
    </>
  ),
  pencil: <path d="M4 20l1-4L16 5l3 3L8 19z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12h.01" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" />
      <path d="M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.5 2.8 3.5 5.5" />
    </>
  ),
  camera: (
    <>
      <path d="M3 7h13v10H3z" />
      <path d="M16 10.5l5-3v9l-5-3z" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 6H4c0 3 1 4.5 3 4.5M17 6h3c0 3-1 4.5-3 4.5M12 14v4M8 20h8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
};

/** Shapes that are filled, not stroked. */
const FILLED: Record<string, ReactNode> = {
  sparkle: <path d="M12 1c.8 6.5 3.7 9.4 10.2 10.2v1.6C15.7 13.6 12.8 16.5 12 23h-.01C11.2 16.5 8.3 13.6 1.8 12.8v-1.6C8.3 10.4 11.2 7.5 12 1z" />,
  // Crescent and star.
  pk: (
    <>
      <path d="M14.8 3.6a8.8 8.8 0 1 0 5.9 13.7A7.3 7.3 0 1 1 14.8 3.6z" />
      <path d="M17.3 6.7l.9 2 2.2.2-1.7 1.5.5 2.1-1.9-1.1-1.9 1.1.5-2.1-1.7-1.5 2.2-.2z" />
    </>
  ),
};

export const ICON_NAMES = [...Object.keys(ICONS), ...Object.keys(FILLED)];

export function Icon({ name, size, color, style }: { name: string; size: number; color: string; style?: CSSProperties }) {
  const filled = FILLED[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : "none"}
      stroke={filled ? "none" : color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", flexShrink: 0, ...style }}
      aria-hidden
    >
      {filled ?? ICONS[name] ?? ICONS.check}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Stickers and shapes.
// ---------------------------------------------------------------------------

/** A round sticker with an icon, tilted like it was stuck on by hand. */
export function IconSticker({
  icon,
  size,
  bg,
  fg,
  rotate = 0,
  order = 0,
  style,
}: {
  icon: string;
  size: number;
  bg: string;
  fg: string;
  rotate?: number;
  order?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      data-a="pop"
      data-d={order}
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `rotate(${rotate}deg)`,
        flexShrink: 0,
        ...style,
      }}
    >
      <Icon name={icon} size={Math.round(size * 0.52)} color={fg} />
    </div>
  );
}

/** A rounded square with a big numeral, for numbered points. */
export function NumberSticker({ value, size, bg, fg, rotate = -6 }: { value: string; size: number; bg: string; fg: string; rotate?: number }) {
  return (
    <div
      data-a="pop"
      data-d={0}
      className="font-display"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: bg,
        color: fg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * (value.length > 1 ? 0.56 : 0.72),
        fontWeight: 800,
        letterSpacing: -3,
        lineHeight: 1,
        transform: `rotate(${rotate}deg)`,
        flexShrink: 0,
      }}
    >
      {value}
    </div>
  );
}

/** A twelve-point seal with a short label. The seal turns slowly in the video. */
export function Burst({
  size,
  fill,
  color,
  label,
  rotate = -10,
  order = 0,
  style,
}: {
  size: number;
  fill: string;
  color: string;
  label: string;
  rotate?: number;
  order?: number;
  style?: CSSProperties;
}) {
  const points: string[] = [];
  for (let i = 0; i < 24; i++) {
    const radius = i % 2 === 0 ? 48 : 40;
    const angle = (Math.PI * 2 * i) / 24;
    points.push(`${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`);
  }
  const words = label.split(" ");
  return (
    <div data-a="pop" data-d={order} style={{ width: size, height: size, position: "relative", flexShrink: 0, ...style }}>
      <svg data-a="spin" width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", position: "absolute", inset: 0 }} aria-hidden>
        <polygon points={points.join(" ")} fill={fill} stroke={fill} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <div
        className="font-display"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color,
          fontSize: Math.min(size * 0.17, (size * 0.78) / (Math.max(...words.map((word) => word.length)) * 0.7)),
          fontWeight: 800,
          lineHeight: 0.98,
          letterSpacing: -0.5,
          textTransform: "uppercase",
          textAlign: "center",
          transform: `rotate(${rotate}deg)`,
        }}
      >
        {words.map((word, i) => (
          <span key={i}>{word}</span>
        ))}
      </div>
    </div>
  );
}

export function Sparkle({ size, color, style }: { size: number; color: string; style?: CSSProperties }) {
  return (
    <div data-a="twinkle" style={{ position: "absolute", width: size, height: size, ...style }}>
      <Icon name="sparkle" size={size} color={color} />
    </div>
  );
}

/** A thick circle outline, usually half off the edge of the slide. */
export function Ring({ size, color, thickness = 44, style }: { size: number; color: string; thickness?: number; style?: CSSProperties }) {
  return (
    <div
      data-a="float"
      style={{ position: "absolute", width: size, height: size, borderRadius: size, border: `${thickness}px solid ${color}`, boxSizing: "border-box", ...style }}
    />
  );
}

/** A strip of repeating words, like printed tape. It scrolls in the video. */
export function Tape({ words, bg, color, rotate, top, reverse = false }: { words: string[]; bg: string; color: string; rotate: number; top: number; reverse?: boolean }) {
  const group = (key: string) => (
    <div key={key} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
      {[0, 1, 2].flatMap((repeat) =>
        words.map((word, i) => (
          <span key={`${repeat}-${i}`} style={{ display: "flex", alignItems: "center", gap: 26, paddingRight: 26 }}>
            <span>{word}</span>
            <Icon name="sparkle" size={30} color={color} />
          </span>
        )),
      )}
    </div>
  );
  return (
    <div
      style={{
        position: "absolute",
        left: -80,
        top,
        width: 1240,
        height: 86,
        background: bg,
        color,
        transform: `rotate(${rotate}deg)`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        data-a={reverse ? "marquee-back" : "marquee"}
        className="font-display"
        style={{ display: "flex", flexShrink: 0, fontSize: 40, fontWeight: 800, letterSpacing: -0.5, textTransform: "uppercase", whiteSpace: "nowrap" }}
      >
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Cover illustrations. Each is drawn for a zone about 936 px wide and 300 px
// tall at the top of a cover; parts may hang over the edge on purpose.
// ---------------------------------------------------------------------------

const card = (extra: CSSProperties): CSSProperties => ({
  position: "absolute",
  background: WHITE,
  color: INK,
  borderRadius: 36,
  boxSizing: "border-box",
  ...extra,
});

function RateCardArt() {
  const rows = ["Dedicated video", "Stories set", "Single post"];
  return (
    <div data-a="float" style={{ position: "absolute", right: 0, top: 6, width: 520, height: 330 }}>
      <div data-a="pop" data-d={1} style={card({ inset: 0, padding: "28px 32px", transform: "rotate(5deg)" })}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
          <div style={{ width: 62, height: 62, borderRadius: 62, background: LIME, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="users" size={34} color={INK} />
          </div>
          <div>
            <div className="font-display" style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1 }}>
              Rate card
            </div>
            <div style={{ width: 150, height: 12, borderRadius: 6, background: RULE, marginTop: 10 }} />
          </div>
        </div>
        {rows.map((row) => (
          <div key={row} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `3px solid ${MIST}`, padding: "13px 0" }}>
            <span style={{ fontSize: 25, fontWeight: 600 }}>{row}</span>
            <span style={{ background: LIME, borderRadius: 999, padding: "6px 18px", fontSize: 22, fontWeight: 800 }}>from …</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmailArt() {
  return (
    <div data-a="float" style={{ position: "absolute", right: 0, top: 6, width: 540, height: 320 }}>
      <div data-a="pop" data-d={1} style={card({ inset: 0, padding: "24px 30px", transform: "rotate(4deg)" })}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <span style={{ width: 16, height: 16, borderRadius: 16, background: INK }} />
          <span style={{ width: 16, height: 16, borderRadius: 16, background: RULE }} />
          <span style={{ width: 16, height: 16, borderRadius: 16, background: RULE }} />
          <span style={{ marginLeft: 10, fontSize: 22, fontWeight: 700, color: "#4a4f49" }}>New message</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: `3px solid ${MIST}`, borderBottom: `3px solid ${MIST}`, padding: "13px 0" }}>
          <span style={{ fontSize: 22, fontWeight: 600, color: "#4a4f49" }}>Subject</span>
          <span className="font-display" style={{ background: LIME, borderRadius: 12, padding: "5px 14px", fontSize: 27, fontWeight: 800, letterSpacing: -0.5 }}>
            Brand × your idea
          </span>
        </div>
        {[100, 92, 64].map((width) => (
          <div key={width} style={{ width: `${width}%`, height: 15, borderRadius: 8, background: MIST, marginTop: 18 }} />
        ))}
        <div style={{ position: "absolute", right: 28, bottom: 24, display: "flex", alignItems: "center", gap: 10, background: FOREST, color: LIME, borderRadius: 999, padding: "10px 22px", fontSize: 24, fontWeight: 800 }}>
          Send
          <Icon name="send" size={24} color={LIME} />
        </div>
      </div>
    </div>
  );
}

function FiveWaysArt() {
  const items: [string, string, string, number, number][] = [
    ["play", LIME, INK, -8, 34],
    ["megaphone", WHITE, INK, 6, 122],
    ["heart", INK, LIME, -5, 6],
    ["bag", MINT, FOREST, 8, 128],
    ["briefcase", LIME, INK, -6, 40],
  ];
  return (
    <div style={{ position: "absolute", right: -14, top: 0, width: 650, height: 300 }}>
      {items.map(([icon, bg, fg, rotate, top], i) => (
        <div key={icon} data-a="float" data-d={i} style={{ position: "absolute", left: i * 124, top }}>
          <IconSticker icon={icon} size={154} bg={bg} fg={fg} rotate={rotate} order={i + 1} />
        </div>
      ))}
    </div>
  );
}

function CpmRpmArt() {
  const bar = (label: string, note: string, width: number, bg: string, order: number): ReactNode => (
    <div
      data-a="grow"
      data-d={order}
      style={{ width, height: 112, borderRadius: 56, background: bg, color: INK, display: "flex", alignItems: "center", gap: 18, padding: "0 38px", boxSizing: "border-box" }}
    >
      <span className="font-display" style={{ fontSize: 66, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
        {label}
      </span>
      <span style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.1 }}>{note}</span>
    </div>
  );
  return (
    <div data-a="float" style={{ position: "absolute", right: -20, top: 24, width: 640, transform: "rotate(-4deg)", display: "flex", flexDirection: "column", gap: 18 }}>
      {bar("CPM", "what advertisers pay", 640, LIME, 1)}
      {bar("RPM", "what you earn", 456, WHITE, 3)}
    </div>
  );
}

const COVER_ART: Record<string, () => ReactNode> = {
  "rate-card": RateCardArt,
  email: EmailArt,
  "five-ways": FiveWaysArt,
  "cpm-rpm": CpmRpmArt,
};

export const COVER_ART_NAMES = Object.keys(COVER_ART);

/** The picture at the top of a cover: a named illustration, or stickers. */
export function CoverArt({ name, tone, seal }: { name?: string | null; tone: Tone; seal: string }) {
  const Art = name ? COVER_ART[name] : undefined;
  if (Art) {
    return (
      <>
        <Art />
        <Burst size={216} fill={tone.pop} color={tone.popFg} label={seal} order={3} style={{ position: "absolute", left: 0, top: 66 }} />
        <Sparkle size={56} color={tone.alt} style={{ left: 250, top: 18 }} />
        <Sparkle size={34} color={tone.pop} style={{ left: 308, top: 250 }} />
      </>
    );
  }
  // No illustration chosen: a seal, an icon sticker and a ring.
  return (
    <>
      <Ring size={360} color={tone.tile} style={{ right: -90, top: -20 }} />
      <Burst size={290} fill={tone.pop} color={tone.popFg} label={seal} order={1} style={{ position: "absolute", right: 150, top: 20 }} />
      <IconSticker icon={name && ICON_NAMES.includes(name) ? name : "bolt"} size={150} bg={tone.alt} fg={tone.altFg} rotate={10} order={2} style={{ position: "absolute", left: 20, top: 110 }} />
      <Sparkle size={56} color={tone.alt} style={{ left: 230, top: 40 }} />
    </>
  );
}
