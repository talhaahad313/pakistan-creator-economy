import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleCard } from "@/components/site/ArticleCard";
import { ArticleView } from "@/components/site/ArticleView";
import { JsonLd } from "@/components/site/Misc";
import { NewsletterBand } from "@/components/site/NewsletterBand";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SITE_NAME, contentTypeLabel, getSection, sectionOf } from "@/lib/constants";
import { getArticleBySlug, getRelatedArticles, isDemoMode, listPublishedSlugs } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";

type Props = PageProps<"/articles/[slug]">;

// Prerender the most recent stories at build time. Anything else is rendered
// on first visit and then cached (ISR). Cache Components needs at least one
// entry, so an empty database falls back to a placeholder that 404s.
export async function generateStaticParams() {
  const slugs = await listPublishedSlugs(60);
  return slugs.length > 0 ? slugs.map(({ slug }) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Story not found", robots: { index: false } };

  const url = `/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    alternates: { canonical: url },
    // Demonstration pieces must never be indexed as if they were reporting.
    // Demonstration pieces are never indexed. Before launch (no database yet)
    // nothing is, so real stories still under review stay out of search too.
    robots: article.is_demo || isDemoMode ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt ?? undefined,
      publishedTime: article.published_at ?? undefined,
      modifiedTime: article.updated_at,
      section: contentTypeLabel(article.content_type),
      images: article.featured_image ? [{ url: article.featured_image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt ?? undefined,
      images: article.featured_image ? [article.featured_image] : undefined,
    },
  };
}

export default function ArticlePage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<ArticleSkeleton />}>
        <ArticleContent params={params} />
      </Suspense>
      <NewsletterBand source="article" />
    </>
  );
}

async function ArticleContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article);
  const section = getSection(sectionOf(article.content_type));
  const url = `${siteUrl}/articles/${article.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": article.content_type === "news" ? "NewsArticle" : "Article",
          headline: article.title,
          description: article.excerpt ?? undefined,
          datePublished: article.published_at ?? undefined,
          dateModified: article.updated_at,
          mainEntityOfPage: url,
          url,
          image: article.featured_image ? [article.featured_image] : undefined,
          articleSection: contentTypeLabel(article.content_type),
          author: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
          publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
          isBasedOn: article.source_url ?? undefined,
        }}
      />
      <ArticleView article={article} />
      {related.length > 0 && (
        <section aria-label="More to read" className="site-container pb-16 sm:pb-20">
          <SectionHeading
            title={`More ${section.label.toLowerCase()}`}
            href={`/${section.slug}`}
            linkLabel={section.allLabel}
          />
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function ArticleSkeleton() {
  return (
    <div aria-busy aria-label="Loading story" className="site-container animate-pulse pb-24 pt-12">
      <div className="mx-auto max-w-[52rem]">
        <div className="h-3 w-40 bg-mist" />
        <div className="mt-5 h-10 w-full bg-mist" />
        <div className="mt-3 h-10 w-3/4 bg-mist" />
        <div className="mt-6 h-5 w-2/3 bg-mist" />
      </div>
      <div className="mx-auto mt-10 aspect-[16/9] max-w-[64rem] rounded-3xl bg-mist" />
    </div>
  );
}
