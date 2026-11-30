import Link from "next/link";
import { contentTypeLabel, geographyLabel, getSection, sectionOf } from "@/lib/constants";
import type { PublicArticle } from "@/lib/types";
import { cn, displayHost, formatShortDate } from "@/lib/utils";
import { ArticleCover } from "./ArticleCover";

export function articleHref(article: Pick<PublicArticle, "slug">): string {
  return `/articles/${article.slug}`;
}

/**
 * Red label followed by geography, e.g. "MONETISATION / PAKISTAN". The label is
 * the topic; with `showType` it is the section instead (used where the story
 * is shown outside its own section, such as the lead story).
 */
export function Kicker({
  article,
  showType = false,
  className,
}: {
  article: PublicArticle;
  showType?: boolean;
  className?: string;
}) {
  const primary = showType
    ? getSection(sectionOf(article.content_type)).label
    : (article.category?.name ?? contentTypeLabel(article.content_type));
  return (
    <p className={cn("kicker flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      <span className="text-brand">{primary}</span>
      <span aria-hidden className="text-rule">/</span>
      <span className="text-slate">{geographyLabel(article.geography)}</span>
      {article.is_demo && (
        <span className="border border-ink px-1 py-px text-[0.5625rem] leading-none tracking-[0.12em] text-ink">
          Demo
        </span>
      )}
    </p>
  );
}

export function Byline({ article, className }: { article: PublicArticle; className?: string }) {
  const host = displayHost(article.source_url);
  const source = article.source_name || host;
  return (
    <p className={cn("text-xs text-slate", className)}>
      <time dateTime={article.published_at ?? undefined}>{formatShortDate(article.published_at)}</time>
      {source && (
        <>
          <span aria-hidden className="mx-1.5">·</span>
          <span>Source: {source}</span>
        </>
      )}
    </p>
  );
}

/** Large lead story used at the top of the homepage. */
export function FeatureCard({ article }: { article: PublicArticle }) {
  return (
    <article className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <Link href={articleHref(article)} className="group block lg:col-span-7" tabIndex={-1} aria-hidden>
        <ArticleCover
          title={article.title}
          slug={article.slug}
          contentType={article.content_type}
          image={article.featured_image}
          alt={article.featured_image_alt}
          aspect="aspect-[16/10]"
          sizes="(min-width: 1024px) 58vw, 100vw"
          priority
        />
      </Link>
      <div className="flex flex-col justify-center lg:col-span-5">
        <Kicker article={article} showType />
        <h2 className="mt-3 font-serif text-[2rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[2.75rem] lg:text-[3rem]">
          <Link href={articleHref(article)}>
            <span className="headline-link">{article.title}</span>
          </Link>
        </h2>
        {article.excerpt && (
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate sm:text-lg">{article.excerpt}</p>
        )}
        <Byline article={article} className="mt-5" />
      </div>
    </article>
  );
}

/** Standard card: image, kicker, headline, description, date and source. */
export function ArticleCard({
  article,
  showExcerpt = true,
  showType = false,
  headingLevel = "h3",
  sizes,
}: {
  article: PublicArticle;
  showExcerpt?: boolean;
  showType?: boolean;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  return (
    <article className="group flex flex-col">
      <Link href={articleHref(article)} tabIndex={-1} aria-hidden className="block">
        <ArticleCover
          title={article.title}
          slug={article.slug}
          contentType={article.content_type}
          image={article.featured_image}
          alt={article.featured_image_alt}
          sizes={sizes}
        />
      </Link>
      <Kicker article={article} showType={showType} className="mt-4" />
      <Heading className="mt-2 font-serif text-[1.375rem] font-semibold leading-[1.18] tracking-[-0.01em]">
        <Link href={articleHref(article)}>
          <span className="headline-link">{article.title}</span>
        </Link>
      </Heading>
      {showExcerpt && article.excerpt && (
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-slate">{article.excerpt}</p>
      )}
      <div className="mt-3 flex items-center justify-between gap-3">
        <Byline article={article} />
        <Link
          href={articleHref(article)}
          className="shrink-0 text-xs font-semibold text-ink underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
          aria-label={`Read more: ${article.title}`}
        >
          Read more
        </Link>
      </div>
    </article>
  );
}

/** Text-led row with a small thumbnail, used in dense lists. */
export function ArticleRow({ article, showType = false }: { article: PublicArticle; showType?: boolean }) {
  return (
    <article className="grid grid-cols-[1fr_auto] items-start gap-5 border-t border-rule py-5 first:border-t-0 first:pt-0">
      <div>
        <Kicker article={article} showType={showType} />
        <h3 className="mt-2 font-serif text-xl font-semibold leading-[1.2] tracking-[-0.01em]">
          <Link href={articleHref(article)}>
            <span className="headline-link">{article.title}</span>
          </Link>
        </h3>
        {article.excerpt && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate">{article.excerpt}</p>
        )}
        <Byline article={article} className="mt-2.5" />
      </div>
      <Link href={articleHref(article)} tabIndex={-1} aria-hidden className="block w-24 sm:w-36">
        <ArticleCover
          title={article.title}
          slug={article.slug}
          contentType={article.content_type}
          image={article.featured_image}
          alt={article.featured_image_alt}
          sizes="144px"
        />
      </Link>
    </article>
  );
}
