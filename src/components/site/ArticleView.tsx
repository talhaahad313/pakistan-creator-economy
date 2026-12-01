import Link from "next/link";
import {
  creatorTypeLabel,
  geographyLabel,
  getSection,
  sectionOf,
} from "@/lib/constants";
import type { PublicArticle } from "@/lib/types";
import { displayHost, formatDate, isHttpUrl, readingMinutes } from "@/lib/utils";
import { DemoBadge } from "./ArticleCard";
import { ArticleCover } from "./ArticleCover";
import { Markdown } from "./Markdown";

/**
 * The full article layout. Shared by the public article page and the admin
 * preview so editors see exactly what readers will see.
 */
export function ArticleView({ article }: { article: PublicArticle }) {
  const section = getSection(sectionOf(article.content_type));
  const sourceHost = displayHost(article.source_url);
  const hasSource = Boolean(article.source_name || article.source_url);

  return (
    <article>
      <header className="site-container pt-4 sm:pt-8">
        <div className="mx-auto max-w-[52rem]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
            <Link
              href={`/${section.slug}`}
              className="rounded-full bg-forest px-3 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-lime hover:bg-ink"
            >
              {section.label}
            </Link>
            {article.category && (
              <Link
                href={`/${section.slug}?topic=${article.category.slug}`}
                className="rounded-full border-[1.5px] border-rule px-3 py-1.5 text-xs font-bold uppercase tracking-[0.04em] hover:border-ink"
              >
                {article.category.name}
              </Link>
            )}
            {article.is_demo && <DemoBadge />}
          </nav>

          <h1 className="mt-4 font-display text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[3.25rem]">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-5 text-xl leading-snug text-slate sm:text-[1.375rem]">{article.excerpt}</p>
          )}

          <dl className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.8125rem] font-medium text-slate">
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

      {/* A header picture appears only when the story has a real one. The
          generated artwork is for cards; under a headline it reads as a
          picture of the story, which it is not. */}
      {article.featured_image && (
        <div className="site-container mt-8">
          <figure className="mx-auto max-w-[52rem]">
            <ArticleCover
              title={article.title}
              slug={article.slug}
              contentType={article.content_type}
              image={article.featured_image}
              alt={article.featured_image_alt}
              aspect="aspect-[16/9]"
              sizes="(min-width: 900px) 832px, 100vw"
              priority
            />
            {article.featured_image_credit && (
              <figcaption className="mt-2 text-xs text-slate">Image: {article.featured_image_credit}</figcaption>
            )}
          </figure>
        </div>
      )}

      <div className="site-container mt-10 pb-16 sm:mt-12">
        <div className="mx-auto max-w-[42.5rem]">
          {article.key_takeaways.length > 0 && (
            <aside aria-labelledby="takeaways-title" className="mb-10 rounded-3xl bg-white p-6 sm:p-7">
              <h2 id="takeaways-title" className="tile-label text-brand">
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2.5">
                {article.key_takeaways.map((point, i) => (
                  <li key={i} className="grid grid-cols-[1.5rem_1fr] gap-3 text-[1.0625rem] leading-snug">
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-lime text-xs font-extrabold"
                    >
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
            <aside aria-labelledby="pk-title" className="mt-10 rounded-3xl bg-lime p-6 sm:p-7">
              <h2 id="pk-title" className="tile-label">
                Why it matters for Pakistani creators
              </h2>
              <p className="mt-3 font-display text-xl font-bold leading-snug tracking-[-0.02em] sm:text-[1.375rem]">
                {article.why_it_matters}
              </p>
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
                    className="font-bold text-brand hover:underline"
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
                <li key={tag.slug} className="rounded-full border-[1.5px] border-rule px-3 py-1 text-xs font-medium text-slate">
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
