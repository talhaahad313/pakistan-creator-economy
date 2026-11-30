import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArticleBySlug, listPublishedSlugs } from "@/lib/data/public";
import { FESTIVAL_STYLES, FestivalArticle, FestivalShell, isFestivalStyle } from "../../../festival";

type Props = PageProps<"/style/[n]/articles/[slug]">;

// PREVIEW ONLY. Article pages for styles 7 to 9: the same stories as the real
// site, laid out in that style.
export async function generateStaticParams() {
  const slugs = await listPublishedSlugs(60);
  const list = slugs.length > 0 ? slugs.map((s) => s.slug) : ["__placeholder__"];
  return FESTIVAL_STYLES.flatMap((n) => list.map((slug) => ({ n, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n, slug } = await params;
  const article = isFestivalStyle(n) ? await getArticleBySlug(slug) : null;
  return { title: article ? `${article.title} (style ${n})` : "Story not found" };
}

export default function StyleArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<Props, "params">) {
  const { n, slug } = await params;
  if (!isFestivalStyle(n)) notFound();
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  return (
    <FestivalShell v={n}>
      <FestivalArticle v={n} article={article} />
    </FestivalShell>
  );
}
