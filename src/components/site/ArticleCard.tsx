import Link from "next/link";
import { contentTypeLabel, geographyLabel, getSection, sectionOf } from "@/lib/constants";
import type { PublicArticle } from "@/lib/types";
import { cn, displayHost, formatShortDate } from "@/lib/utils";
import { ArticleCover } from "./ArticleCover";

export function articleHref(article: Pick<PublicArticle, "slug">): string {
  return `/articles/${article.slug}`;
}

/** Demonstration content is always labelled. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full border border-current px-1.5 py-px text-[0.5625rem] font-bold uppercase leading-none tracking-[0.1em]",
        className,
      )}
    >
      Demo
    </span>
  );
}

/**
 * Label above a headline. It is the topic by default; with `showType` it is
 * the section instead (used where stories from several sections are mixed).
 */
export function storyLabel(article: PublicArticle, showType = false): string {
  return showType
    ? getSection(sectionOf(article.content_type)).label
    : (article.category?.name ?? contentTypeLabel(article.content_type));
}

/** Date, region and (optionally) the source, on one quiet line. */
export function StoryMeta({
  article,
  showSource = false,
  className,
}: {
  article: PublicArticle;
  showSource?: boolean;
  className?: string;
}) {
  const source = article.source_name || displayHost(article.source_url);
  return (
    <p className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.8125rem] font-medium", className)}>
      <time dateTime={article.published_at ?? undefined}>{formatShortDate(article.published_at)}</time>
      <span aria-hidden>·</span>
      <span>{geographyLabel(article.geography)}</span>
      {showSource && source && (
        <>
          <span aria-hidden>·</span>
          <span>Source: {source}</span>
        </>
      )}
      {article.is_demo && <DemoBadge className="ml-1" />}
    </p>
  );
}

/** Standard card: the whole white tile is one link. */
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
    <Link
      href={articleHref(article)}
      className="group flex h-full flex-col rounded-3xl bg-white p-2.5 transition-transform duration-150 hover:-translate-y-1"
    >
      <ArticleCover
        title={article.title}
        slug={article.slug}
        contentType={article.content_type}
        image={article.featured_image}
        alt={article.featured_image_alt}
        sizes={sizes}
      />
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="tile-label text-brand">{storyLabel(article, showType)}</p>
        <Heading className="display mt-2.5 text-[1.375rem] leading-[1.12]">{article.title}</Heading>
        {showExcerpt && article.excerpt && (
          <p className="mt-2 line-clamp-2 text-[0.9375rem] leading-relaxed text-slate">{article.excerpt}</p>
        )}
        <StoryMeta article={article} className="mt-auto pt-4 text-slate" />
      </div>
    </Link>
  );
}
