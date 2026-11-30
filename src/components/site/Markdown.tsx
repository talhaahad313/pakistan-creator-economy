import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

/**
 * Renders editor-written Markdown. Raw HTML is not enabled, so content from
 * the database cannot inject markup or scripts. External links open in a new
 * tab; body headings start at h2 because the page title is the h1.
 */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose-article", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,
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
