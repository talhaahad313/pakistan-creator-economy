import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { StatusBadge } from "@/components/admin/ui";
import { ArticleView } from "@/components/site/ArticleView";
import { requireStaff } from "@/lib/auth";
import { statusLabel } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Article, PublicArticle } from "@/lib/types";

export const metadata: Metadata = { title: "Preview" };

/** Shows a draft exactly as readers will see it. Staff only; never cached. */
export default async function PreviewArticlePage({ params }: PageProps<"/admin/articles/[id]/preview">) {
  await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("articles")
    .select("*, category:categories(name,slug), tags:article_tags(tag:tags(name,slug))")
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();

  const row = data as Article & {
    category: { name: string; slug: string } | null;
    tags: { tag: { name: string; slug: string } | null }[];
  };

  const article: PublicArticle = {
    ...row,
    published_at: row.published_at ?? row.updated_at,
    key_takeaways: row.key_takeaways ?? [],
    tags: (row.tags ?? []).flatMap((t) => (t.tag ? [t.tag] : [])),
  };

  return (
    <div className="-mx-4 -my-6 sm:-mx-8 sm:-my-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-[#fefaf0] px-4 py-2.5 text-[0.8125rem] sm:px-8">
        <p className="flex items-center gap-2">
          <span className="font-semibold">Preview</span>
          <StatusBadge status={row.status} label={statusLabel(row.status)} />
          <span className="text-slate">
            {row.status === "published" ? "This is the live version." : "Not visible to the public."}
          </span>
        </p>
        <Link href={`/admin/articles/${row.id}`} className="font-semibold hover:underline">
          ← Back to editor
        </Link>
      </div>
      <div className="bg-white pb-10 font-sans">
        <ArticleView article={article} />
      </div>
    </div>
  );
}
