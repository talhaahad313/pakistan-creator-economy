import Image from "next/image";
import { supabaseUrl } from "@/lib/env";
import { cn, hashString } from "@/lib/utils";

type CoverProps = {
  title: string;
  slug: string;
  contentType: string;
  image?: string | null;
  alt?: string | null;
  /** Tailwind aspect class, e.g. "aspect-[3/2]". */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Featured image for a story. When an article has no image we render a
 * generated editorial cover instead of a grey box or a stock photo: one
 * pattern per content type, with tone and accent picked from the slug so the
 * same story always looks the same.
 */
export function ArticleCover({
  title,
  slug,
  contentType,
  image,
  alt,
  aspect = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className,
}: CoverProps) {
  return (
    <div className={cn("relative w-full overflow-hidden rounded-2xl bg-mist", aspect, className)}>
      {image ? (
        <Image
          src={image}
          alt={alt || title}
          fill
          sizes={sizes}
          priority={priority}
          // Only images in our own storage bucket go through the optimiser.
          unoptimized={!supabaseUrl || !image.startsWith(supabaseUrl)}
          className="object-cover"
        />
      ) : (
        <GeneratedCover slug={slug} contentType={contentType} />
      )}
    </div>
  );
}

// Three tones, picked from the slug so a story always looks the same.
const TONES = [
  { bg: "#0c3b2a", fg: "#efffe0", soft: "#1d5a40", accent: "#c8f03c" }, // forest
  { bg: "#e4e2d6", fg: "#101410", soft: "#c8c5b6", accent: "#17a05d" }, // sand
  { bg: "#c8f03c", fg: "#101410", soft: "#a5cc24", accent: "#0c3b2a" }, // lime
] as const;

export function GeneratedCover({ slug, contentType }: { slug: string; contentType: string }) {
  const h = hashString(slug);
  const { bg, fg, soft, accent: hot } = TONES[h % 3];
  const accent = h % 7;

  return (
    <svg
      aria-hidden
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <rect width="600" height="400" fill={bg} />
      {pattern(contentType, { fg, soft, hot, accent, h })}
    </svg>
  );
}

function pattern(
  contentType: string,
  { fg, soft, hot, accent, h }: { fg: string; soft: string; hot: string; accent: number; h: number },
) {
  switch (contentType) {
    // Sound-wave rings: conversations and interviews.
    case "interview_breakdown": {
      const cx = 140 + (h % 5) * 80;
      return (
        <g fill="none" strokeWidth="2">
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={cx}
              cy={420}
              r={60 + i * 46}
              stroke={i === accent % 9 ? hot : i % 2 ? soft : fg}
              strokeWidth={i === accent % 9 ? 6 : 2}
            />
          ))}
        </g>
      );
    }
    // Stacked blocks: something being built.
    case "case_study": {
      const cols = 6;
      return (
        <g>
          {Array.from({ length: cols }, (_, i) => {
            const height = 70 + ((h >>> (i * 3)) % 6) * 44;
            return (
              <rect
                key={i}
                x={60 + i * 84}
                y={400 - height}
                width={60}
                height={height}
                fill={i === accent % cols ? hot : i % 2 ? soft : fg}
              />
            );
          })}
        </g>
      );
    }
    // Dot grid with a marked step: a playbook.
    case "practical_guide": {
      const cols = 10;
      const rows = 6;
      const target = h % (cols * rows);
      return (
        <g>
          {Array.from({ length: cols * rows }, (_, i) => {
            const x = 75 + (i % cols) * 50;
            const y = 75 + Math.floor(i / cols) * 50;
            const hit = i === target;
            return <circle key={i} cx={x} cy={y} r={hit ? 17 : 5} fill={hit ? hot : i < target ? fg : soft} />;
          })}
        </g>
      );
    }
    // Diagonal rules: analysis and explainers.
    case "industry_insight": {
      return (
        <g strokeLinecap="square">
          {Array.from({ length: 14 }, (_, i) => (
            <line
              key={i}
              x1={-200 + i * 70}
              y1={420}
              x2={100 + i * 70}
              y2={-20}
              stroke={i === 3 + (accent % 8) ? hot : i % 3 ? soft : fg}
              strokeWidth={i === 3 + (accent % 8) ? 14 : 3}
            />
          ))}
        </g>
      );
    }
    // Chart line: research and data.
    case "research_report": {
      const pts = Array.from({ length: 8 }, (_, i) => {
        const y = 300 - ((h >>> (i * 2)) % 8) * 26 - i * 8;
        return [60 + i * 68, y] as const;
      });
      return (
        <g>
          {[100, 170, 240, 310].map((y) => (
            <line key={y} x1="60" x2="540" y1={y} y2={y} stroke={soft} strokeWidth="1.5" />
          ))}
          <polyline
            points={pts.map((p) => p.join(",")).join(" ")}
            fill="none"
            stroke={fg}
            strokeWidth="4"
          />
          <circle cx={pts[7][0]} cy={pts[7][1]} r="13" fill={hot} />
        </g>
      );
    }
    // Equaliser bars: the news feed.
    default: {
      const bars = 22;
      return (
        <g>
          {Array.from({ length: bars }, (_, i) => {
            const height = 40 + ((h >>> (i % 16)) % 9) * 30 + (i % 3) * 14;
            return (
              <rect
                key={i}
                x={48 + i * 23}
                y={(400 - height) / 2}
                width={11}
                height={height}
                fill={i === 4 + (accent % 14) ? hot : i % 4 === 0 ? soft : fg}
              />
            );
          })}
        </g>
      );
    }
  }
}
