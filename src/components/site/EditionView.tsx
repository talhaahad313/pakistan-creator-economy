import Link from "next/link";
import type { Edition, EditionBlock } from "@/lib/types";
import { cn, displayHost, isHttpUrl } from "@/lib/utils";

function isInternal(url: string) {
  return url.startsWith("/");
}

function BlockLink({ block, children, className }: { block: EditionBlock; children: React.ReactNode; className?: string }) {
  const url = block.link_url || block.source_url;
  if (url && isInternal(url)) {
    return (
      <Link href={url} className={className}>
        {children}
      </Link>
    );
  }
  if (isHttpUrl(url)) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return <span className={className}>{children}</span>;
}

/**
 * Renders a newsletter edition's blocks for the web: on the homepage
 * ("The Creator Brief"), on the newsletter page preview and on the public
 * archive page. `compact` drops summaries to a tighter numbered list.
 */
export function EditionBlocks({
  edition,
  limit,
  compact = false,
}: {
  edition: Edition;
  limit?: number;
  compact?: boolean;
}) {
  const blocks = limit ? edition.content.slice(0, limit) : edition.content;
  // Position of each numbered story among the stories only (custom sections are not counted).
  const storyNumbers = blocks.map((block, i) => blocks.slice(0, i + 1).filter((b) => b.kind === "story").length);

  return (
    <ol className="grid">
      {blocks.map((block, blockIndex) => {
        const storyNumber = storyNumbers[blockIndex];
        const source = block.source_name || displayHost(block.source_url);
        return (
          <li key={block.id} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-mist py-5 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_1fr]">
            <span aria-hidden className="font-display text-2xl font-extrabold leading-none text-brand sm:text-[1.75rem]">
              {block.kind === "story" ? String(storyNumber).padStart(2, "0") : "—"}
            </span>
            <div>
              {block.label && <p className="kicker mb-1.5 text-slate">{block.label}</p>}
              {block.headline && (
                <h3 className="font-display text-xl font-extrabold leading-[1.2] tracking-[-0.035em]">
                  <BlockLink block={block}>
                    <span className="headline-link">{block.headline}</span>
                  </BlockLink>
                </h3>
              )}
              {block.summary && (
                <p className={cn("mt-1.5 text-[0.9375rem] leading-relaxed text-slate", compact && "line-clamp-2")}>
                  {block.summary}
                </p>
              )}
              {block.why_it_matters && !compact && (
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                  <span className="font-semibold">Why it matters: </span>
                  {block.why_it_matters}
                </p>
              )}
              {source && (
                <p className="mt-2 text-xs text-slate">
                  Source:{" "}
                  {isHttpUrl(block.source_url) ? (
                    <a
                      href={block.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-brand underline-offset-2 hover:text-brand"
                    >
                      {source}
                    </a>
                  ) : (
                    source
                  )}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
