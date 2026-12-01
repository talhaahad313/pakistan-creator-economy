import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

/** The video id from a YouTube watch, share or embed address, or null. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else if (u.pathname.startsWith("/embed/") || u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2];
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** A privacy-friendly YouTube player. Nothing loads from YouTube until it scrolls near the screen. */
function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  return (
    <div className="not-prose aspect-video overflow-hidden rounded-2xl bg-ink">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full border-0"
      />
    </div>
  );
}

type HastNode = { type: string; tagName?: string; value?: string; properties?: { href?: unknown }; children?: HastNode[] };
const textOf = (node: HastNode): string => node.value ?? (node.children ?? []).map(textOf).join("");

/**
 * Renders editor-written Markdown. Raw HTML is not enabled, so content from
 * the database cannot inject markup or scripts. External links open in a new
 * tab; body headings start at h2 because the page title is the h1.
 *
 * One convention: a YouTube link on a line of its own becomes an embedded
 * player, so a story can show the interview or video it is about.
 */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose-article", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,
          p: ({ node, children }) => {
            const kids = ((node as HastNode | undefined)?.children ?? []).filter(
              (k) => !(k.type === "text" && !k.value?.trim()),
            );
            const only = kids.length === 1 ? kids[0] : null;
            const href = only?.tagName === "a" && typeof only.properties?.href === "string" ? only.properties.href : null;
            const id = href ? youtubeId(href) : null;
            if (id && only) {
              const label = textOf(only);
              return <YouTubeEmbed id={id} title={label.startsWith("http") ? "Video" : label} />;
            }
            return <p>{children}</p>;
          },
          a: ({ href, children }) => {
            const url = href ?? "";
            if (url.startsWith("/") || url.startsWith("#")) {
              return <Link href={url}>{children}</Link>;
            }
            return (
              <a href={url} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          img: ({ src, alt }) =>
            typeof src === "string" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />
            ) : null,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
