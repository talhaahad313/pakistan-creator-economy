import Link from "next/link";
import {
  contentTypeLabel,
  creatorTypeLabel,
  geographyLabel,
  sectionOf,
} from "@/lib/constants";
import type { PublicArticle } from "@/lib/types";
import { displayHost, formatDate, isHttpUrl, readingMinutes } from "@/lib/utils";
import { ArticleCover } from "./ArticleCover";
import { Markdown } from "./Markdown";

/**
 * The full article layout. Shared by the public article page and the admin
 * preview so editors see exactly what readers will see.
 */
export function ArticleView({ article }: { article: PublicArticle }) {
  const section = sectionOf(article.content_type);
  const sourceHost = displayHost(article.source_url);
  const hasSource = Boolean(article.source_name || article.source_url);

  return (
    <article>
      <header className="site-container pt-8 sm:pt-12">
        <div className="mx-auto max-w-[52rem]">
          <nav aria-label="Breadcrumb" className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link href={`/${section}`} className="text-brand hover:underline">
              {section === "latest" ? "Latest" : "Learn"}
            </Link>
            <span aria-hidden className="text-rule">/</span>
            <span className="text-slate">{contentTypeLabel(article.content_type)}</span>
            {article.category && (
              <>
                <span aria-hidden className="text-rule">/</span>
                <Link href={`/${section}?topic=${article.category.slug}`} className="text-slate hover:text-brand">
                  {article.category.name}
                </Link>
              </>
            )}
            {article.is_demo && (
              <span className="border border-ink px-1 py-px text-[0.5625rem] leading-none tracking-[0.12em] text-ink">
                Demo
              </span>
            )}
          </nav>

          <h1 className="mt-4 font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[3.25rem]">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-5 font-serif text-xl leading-snug text-slate sm:text-2xl">{article.excerpt}</p>
          )}

          <dl className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 border-y border-rule py-3 text-[0.8125rem] text-slate">
            <div>
              <dt className="sr-only">Published</dt>
              <dd>
                <time dateTime={article.published_at ?? undefined}>{formatDate(article.published_at)}</time>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Region</dt>
              <dd>{geographyLabel(article.geography)}</dd>
            </div>
            {article.creator_type && (
              <div>
                <dt className="sr-only">Creator type</dt>
                <dd>{creatorTypeLabel(article.creator_type)}</dd>
              </div>
            )}
            <div>
              <dt className="sr-only">Reading time</dt>
              <dd>{readingMinutes(article.content)} min read</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="site-container mt-8">
        <figure className="mx-auto max-w-[64rem]">
          <ArticleCover
            title={article.title}
            slug={article.slug}
            contentType={article.content_type}
            image={article.featured_image}
            alt={article.featured_image_alt}
            aspect="aspect-[16/9]"
            sizes="(min-width: 1100px) 1024px, 100vw"
            priority
          />
          {article.featured_image && article.featured_image_credit && (
            <figcaption className="mt-2 text-xs text-slate">Image: {article.featured_image_credit}</figcaption>
          )}
        </figure>
      </div>

      <div className="site-container mt-10 pb-16 sm:mt-12">
        <div className="mx-auto max-w-[42.5rem]">
          {article.key_takeaways.length > 0 && (
            <aside aria-labelledby="takeaways-title" className="mb-10 border-t-2 border-ink bg-mist p-5 sm:p-6">
              <h2 id="takeaways-title" className="kicker text-brand">
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2.5">
                {article.key_takeaways.map((point, i) => (
                  <li key={i} className="grid grid-cols-[1.5rem_1fr] text-[1.0625rem] leading-snug">
                    <span aria-hidden className="font-serif font-semibold text-brand">
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {article.content && <Markdown>{article.content}</Markdown>}

          {article.why_it_matters && (
            <aside aria-labelledby="pk-title" className="mt-10 border-l-[3px] border-brand pl-5">
              <h2 id="pk-title" className="kicker text-brand">
                Why it matters for Pakistani creators
              </h2>
              <p className="mt-2 font-serif text-xl leading-snug sm:text-[1.375rem]">{article.why_it_matters}</p>
            </aside>
          )}

          {hasSource && (
            <section aria-labelledby="source-title" className="mt-10 border-t border-rule pt-5">
              <h2 id="source-title" className="kicker text-slate">
                Source
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">
                {isHttpUrl(article.source_url) ? (
                  <a
                    href={article.source_url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
                  >
                    {article.source_name || sourceHost}
                    <span aria-hidden> ↗</span>
                  </a>
                ) : (
                  <span className="font-semibold">{article.source_name}</span>
                )}
                {article.source_author && <span className="text-slate"> · By {article.source_author}</span>}
                {article.original_published_at && (
                  <span className="text-slate">
                    {" "}
                    · Originally published {formatDate(article.original_published_at)}
                  </span>
                )}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate">
                This is an original summary and analysis. Read the source for the full reporting.{" "}
                <Link href="/editorial-policy" className="underline underline-offset-2 hover:text-brand">
                  How we work
                </Link>
                .
              </p>
            </section>
          )}

          {article.tags && article.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <li key={tag.slug} className="border border-rule px-2.5 py-1 text-xs text-slate">
                  {tag.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
