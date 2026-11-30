import { FreshOnNavigate } from "@/components/admin/FreshOnNavigate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { PageTitle } from "@/components/admin/ui";
import { isAiConfigured } from "@/lib/ai/provider";
import { requireStaff } from "@/lib/auth";
import type { ArticleStatus } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Article, ArticleNote } from "@/lib/types";

export const metadata: Metadata = { title: "Edit article" };

export const maxDuration = 300;

export default async function EditArticlePage({ params, searchParams }: PageProps<"/admin/articles/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const { created } = await searchParams;

  const supabase = await createServerSupabase();
  const [{ data: article }, categories, sources, notes, tags] = await Promise.all([
    supabase.from("articles").select("*").eq("id", id).maybeSingle(),
    supabase.from("categories").select("id,name,slug").order("sort_order").then((r) => r.data ?? []),
    supabase.from("sources").select("id,name").order("name").then((r) => r.data ?? []),
    supabase
      .from("article_notes")
      .select("id,article_id,author_email,kind,body,created_at")
      .eq("article_id", id)
      .order("created_at", { ascending: false })
      .then((r) => (r.data ?? []) as ArticleNote[]),
    supabase
      .from("article_tags")
      .select("tag:tags(name)")
      .eq("article_id", id)
      .then((r) =>
        ((r.data ?? []) as unknown as { tag: { name: string } | { name: string }[] | null }[]).flatMap((row) =>
          Array.isArray(row.tag) ? row.tag.map((t) => t.name) : row.tag ? [row.tag.name] : [],
        ),
      ),
  ]);

  if (!article) notFound();
  const a = article as Article;

  return (
    <>
      <PageTitle title={a.title} back={{ href: "/admin/articles", label: "Articles" }} />
      <FreshOnNavigate>
        <ArticleEditor
        role={staff.role}
        initialStatus={a.status as ArticleStatus}
        categories={categories}
        sources={sources}
        notes={notes}
        aiConfigured={isAiConfigured()}
        justCreated={Boolean(created)}
        initial={{
          id: a.id,
          title: a.title,
          slug: a.slug,
          excerpt: a.excerpt ?? "",
          content: a.content ?? "",
          featured_image: a.featured_image ?? "",
          featured_image_alt: a.featured_image_alt ?? "",
          featured_image_credit: a.featured_image_credit ?? "",
          content_type: a.content_type,
          category_id: a.category_id ?? "",
          geography: a.geography,
          creator_type: a.creator_type ?? "",
          is_featured: a.is_featured,
          why_it_matters: a.why_it_matters ?? "",
          key_takeaways: a.key_takeaways ?? [],
          tags,
          source_id: a.source_id ?? "",
          source_name: a.source_name ?? "",
          source_url: a.source_url ?? "",
          source_author: a.source_author ?? "",
          original_published_at: a.original_published_at ?? "",
          discovered_at: a.discovered_at ?? "",
          published_at: a.published_at ?? "",
          ai_assisted: a.ai_assisted,
        }}
      />
      </FreshOnNavigate>
    </>
  );
}
