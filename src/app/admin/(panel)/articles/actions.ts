"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { check, fieldErrors, logActivity, must, runAction } from "@/lib/admin/helpers";
import { analyseSource, draftArticle, type ArticleDraft, type SourceAnalysis } from "@/lib/ai/tasks";
import { AiError } from "@/lib/ai/provider";
import { fetchSourceText } from "@/lib/ai/source";
import { AuthError, assertAdmin, assertStaff } from "@/lib/auth";
import { CONTENT_TYPES, CREATOR_TYPES, GEOGRAPHIES, type ArticleStatus } from "@/lib/constants";
import { CACHE_TAGS } from "@/lib/data/public";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { slugify } from "@/lib/utils";

const httpUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Links must start with http:// or https://");

const isoDate = z
  .string()
  .trim()
  .refine((v) => v === "" || !Number.isNaN(Date.parse(v)), "That date is not valid.");

const articleSchema = z.object({
  id: z.uuid().optional(),
  title: z.string().trim().min(1, "Add a headline.").max(300, "Keep the headline under 300 characters."),
  slug: z
    .string()
    .trim()
    .max(90)
    .refine((v) => v === "" || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v), "Use lowercase letters, numbers and hyphens only."),
  excerpt: z.string().trim().max(600, "Keep the description under 600 characters."),
  content: z.string().max(200_000),
  featured_image: httpUrl,
  featured_image_alt: z.string().trim().max(300),
  featured_image_credit: z.string().trim().max(200),
  content_type: z.enum(CONTENT_TYPES.map((t) => t.value) as [string, ...string[]]),
  category_id: z.union([z.uuid(), z.literal("")]),
  geography: z.enum(GEOGRAPHIES.map((g) => g.value) as [string, ...string[]]),
  creator_type: z.union([z.enum(CREATOR_TYPES.map((c) => c.value) as [string, ...string[]]), z.literal("")]),
  is_featured: z.boolean(),
  why_it_matters: z.string().trim().max(2000),
  key_takeaways: z.array(z.string().trim().min(1).max(400)).max(10),
  tags: z.array(z.string().trim().min(1).max(60)).max(15),
  source_id: z.union([z.uuid(), z.literal("")]),
  source_name: z.string().trim().max(200),
  source_url: httpUrl,
  source_author: z.string().trim().max(200),
  original_published_at: isoDate,
  discovered_at: isoDate,
  published_at: isoDate,
  ai_assisted: z.boolean(),
});

export type ArticleInput = z.input<typeof articleSchema>;

export type ArticleIntent =
  | "save"
  | "draft"
  | "submit"
  | "approve"
  | "publish"
  | "unpublish"
  | "reject"
  | "archive";

const ADMIN_INTENTS: ArticleIntent[] = ["approve", "publish", "unpublish", "reject"];

const INTENT_STATUS: Partial<Record<ArticleIntent, ArticleStatus>> = {
  draft: "draft",
  submit: "in_review",
  approve: "approved",
  publish: "published",
  unpublish: "draft",
  reject: "rejected",
  archive: "archived",
};

const nullIfEmpty = (v: string) => (v === "" ? null : v);
const dateOrNull = (v: string) => (v === "" ? null : new Date(v).toISOString());

/**
 * Create or update an article and, optionally, move it through the workflow.
 * The same rules are enforced again by the database trigger
 * `articles_enforce_workflow`, so this cannot be bypassed from the browser.
 */
export async function saveArticleAction(
  input: ArticleInput,
  intent: ArticleIntent,
  rejectionReason?: string,
): Promise<ActionResult<{ id: string; status: ArticleStatus; slug: string }>> {
  return runAction(async () => {
    const staff = ADMIN_INTENTS.includes(intent) ? await assertAdmin() : await assertStaff();

    const parsed = articleSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: "Some fields need attention.", fieldErrors: fieldErrors(parsed.error.issues) };
    }
    const data = parsed.data;
    const supabase = await createServerSupabase();

    const existing = data.id
      ? check(await supabase.from("articles").select("id,status,slug,title").eq("id", data.id).maybeSingle())
      : null;
    if (data.id && !existing) return { ok: false, message: "This article no longer exists." };

    const previousStatus = (existing?.status ?? null) as ArticleStatus | null;
    const status: ArticleStatus = INTENT_STATUS[intent] ?? previousStatus ?? "draft";

    // Anything headed for readers must be complete.
    if (["in_review", "approved", "published"].includes(status)) {
      const missing: Record<string, string> = {};
      if (!data.excerpt) missing.excerpt = "Add a short description before submitting.";
      if (data.content.trim().length < 50) missing.content = "Write the article body before submitting.";
      if (Object.keys(missing).length > 0) {
        return { ok: false, message: "Complete the article before moving it forward.", fieldErrors: missing };
      }
    }
    if (intent === "reject" && !rejectionReason?.trim()) {
      return { ok: false, message: "Add a short reason so the writer knows what to change." };
    }

    // Slug: generated from the headline when left empty, made unique if needed.
    let slug = data.slug || slugify(data.title);
    if (!slug) return { ok: false, message: "Add a URL slug.", fieldErrors: { slug: "Add a URL slug." } };
    if (!existing || existing.slug !== slug) {
      const clash = check(await supabase.from("articles").select("id").eq("slug", slug).maybeSingle());
      if (clash && clash.id !== data.id) {
        if (data.slug) {
          return { ok: false, message: "That URL slug is already in use.", fieldErrors: { slug: "Already in use." } };
        }
        slug = `${slug.slice(0, 80)}-${Math.random().toString(36).slice(2, 6)}`;
      }
    }

    // Keep the public source name in step with the source library entry.
    let sourceName = data.source_name;
    if (data.source_id && !sourceName) {
      const source = check(await supabase.from("sources").select("name").eq("id", data.source_id).maybeSingle());
      sourceName = source?.name ?? "";
    }

    const row = {
      title: data.title,
      slug,
      excerpt: nullIfEmpty(data.excerpt),
      content: data.content,
      featured_image: nullIfEmpty(data.featured_image),
      featured_image_alt: nullIfEmpty(data.featured_image_alt),
      featured_image_credit: nullIfEmpty(data.featured_image_credit),
      content_type: data.content_type,
      category_id: nullIfEmpty(data.category_id),
      geography: data.geography,
      creator_type: nullIfEmpty(data.creator_type),
      is_featured: data.is_featured,
      why_it_matters: nullIfEmpty(data.why_it_matters),
      key_takeaways: data.key_takeaways,
      source_id: nullIfEmpty(data.source_id),
      source_name: nullIfEmpty(sourceName),
      source_url: nullIfEmpty(data.source_url),
      source_author: nullIfEmpty(data.source_author),
      original_published_at: dateOrNull(data.original_published_at),
      ...(data.discovered_at ? { discovered_at: dateOrNull(data.discovered_at) } : {}),
      published_at: dateOrNull(data.published_at),
      ai_assisted: data.ai_assisted,
      status,
    };

    const saved = existing
      ? must(await supabase.from("articles").update(row).eq("id", existing.id).select("id,status,slug,published_at").single())
      : must(await supabase.from("articles").insert(row).select("id,status,slug,published_at").single());

    // Tags: create any new ones, then replace this article's set.
    const tagRows = [...new Map(data.tags.map((name) => [slugify(name), name])).entries()]
      .filter(([tagSlug]) => tagSlug)
      .map(([tagSlug, name]) => ({ slug: tagSlug, name }));
    if (tagRows.length > 0) {
      check(await supabase.from("tags").upsert(tagRows, { onConflict: "slug", ignoreDuplicates: true }));
    }
    check(await supabase.from("article_tags").delete().eq("article_id", saved.id));
    if (tagRows.length > 0) {
      const tagIds = check(await supabase.from("tags").select("id").in("slug", tagRows.map((t) => t.slug))) ?? [];
      check(await supabase.from("article_tags").insert(tagIds.map((t) => ({ article_id: saved.id, tag_id: t.id }))));
    }

    if (intent === "reject" && rejectionReason) {
      check(
        await supabase.from("article_notes").insert({
          article_id: saved.id,
          author_id: staff.id,
          author_email: staff.email,
          kind: "rejection",
          body: rejectionReason.trim().slice(0, 4000),
        }),
      );
    }

    const scheduled =
      status === "published" && saved.published_at && new Date(saved.published_at).getTime() > Date.now();
    const verb = !existing
      ? "created"
      : intent === "save"
        ? "updated"
        : intent === "publish"
          ? scheduled
            ? "scheduled"
            : "published"
          : ({ draft: "updated", submit: "submitted", approve: "approved", unpublish: "unpublished", reject: "rejected", archive: "archived" } as const)[intent];
    await logActivity(supabase, staff, verb, "article", saved.id, data.title);

    // Refresh the public site whenever something published is touched.
    if (status === "published" || previousStatus === "published") updateTag(CACHE_TAGS.articles);

    const messages: Record<ArticleIntent, string> = {
      save: "Saved.",
      draft: "Moved to drafts.",
      submit: "Submitted for approval.",
      approve: "Approved. It is ready to publish.",
      publish: scheduled ? "Scheduled. It will appear on the site at the chosen time." : "Published. It is live on the site.",
      unpublish: "Unpublished. It is back in drafts.",
      reject: "Rejected and returned to the writer.",
      archive: "Archived.",
    };

    if (!existing) redirect(`/admin/articles/${saved.id}?created=1`);
    return {
      ok: true,
      message: messages[intent],
      data: { id: saved.id, status: saved.status as ArticleStatus, slug: saved.slug },
    };
  });
}

export async function deleteArticleAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();
    const article = check(await supabase.from("articles").select("id,title,status").eq("id", id).maybeSingle());
    if (!article) return { ok: false, message: "This article no longer exists." };
    check(await supabase.from("articles").delete().eq("id", id));
    await logActivity(supabase, staff, "deleted", "article", null, article.title);
    if (article.status === "published") updateTag(CACHE_TAGS.articles);
    redirect("/admin/articles?deleted=1");
  });
}

export async function addArticleNoteAction(
  articleId: string,
  body: string,
  kind: "note" | "verification" = "note",
): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertStaff();
    const text = body.trim();
    if (!text) return { ok: false, message: "Write a note first." };
    const supabase = await createServerSupabase();
    check(
      await supabase.from("article_notes").insert({
        article_id: articleId,
        author_id: staff.id,
        author_email: staff.email,
        kind,
        body: text.slice(0, 4000),
      }),
    );
    return { ok: true, message: "Note added." };
  });
}

const inboxSchema = z.object({
  title: z.string().trim().min(1, "Add a working headline.").max(300),
  source_url: httpUrl,
});

/** Quick capture: drop a lead into the Inbox to be written up later. */
export async function addToInboxAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertStaff();
    const parsed = inboxSchema.safeParse({
      title: formData.get("title"),
      source_url: formData.get("source_url") ?? "",
    });
    if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };

    const supabase = await createServerSupabase();
    const base = slugify(parsed.data.title) || "untitled";
    const slug = `${base.slice(0, 80)}-${Math.random().toString(36).slice(2, 6)}`;
    const saved = must(
      await supabase
        .from("articles")
        .insert({
          title: parsed.data.title,
          slug,
          status: "inbox",
          source_url: nullIfEmpty(parsed.data.source_url),
        })
        .select("id")
        .single(),
    );
    await logActivity(supabase, staff, "created", "article", saved.id, parsed.data.title);
    return { ok: true, message: "Added to the Inbox." };
  });
}

// --- AI assistant -------------------------------------------------------------
// These return suggestions to the editor's screen. They never save anything
// and never change an article's status.

export type AiResult<T> = { ok: true; data: T } | { ok: false; message: string };

async function runAi<T>(fn: () => Promise<T>): Promise<AiResult<T>> {
  try {
    await assertStaff();
    return { ok: true, data: await fn() };
  } catch (error) {
    if (error instanceof AiError) return { ok: false, message: error.message };
    if (error instanceof AuthError) return { ok: false, message: error.message };
    console.error("[ai action]", error);
    return { ok: false, message: "The AI assistant failed unexpectedly. Please try again." };
  }
}

export async function fetchSourceAction(url: string): Promise<AiResult<{ text: string; title: string | null }>> {
  return runAi(async () => {
    const result = await fetchSourceText(url.trim());
    if (!result.ok) throw new AiError(result.reason, "insufficient_source");
    return { text: result.text, title: result.title };
  });
}

export async function analyseSourceAction(input: {
  sourceText: string;
  sourceUrl: string;
  title: string;
}): Promise<AiResult<SourceAnalysis>> {
  return runAi(async () => {
    const supabase = await createServerSupabase();
    const categories = check(await supabase.from("categories").select("slug,name").order("sort_order")) ?? [];
    return analyseSource({
      sourceText: input.sourceText,
      sourceUrl: input.sourceUrl || undefined,
      title: input.title || undefined,
      categories,
    });
  });
}

export async function draftArticleAction(input: {
  contentType: string;
  sourceText: string;
  sourceUrl: string;
  sourceName: string;
  title: string;
}): Promise<AiResult<ArticleDraft>> {
  return runAi(() =>
    draftArticle({
      contentType: input.contentType,
      sourceText: input.sourceText,
      sourceUrl: input.sourceUrl || undefined,
      sourceName: input.sourceName || undefined,
      title: input.title || undefined,
    }),
  );
}
