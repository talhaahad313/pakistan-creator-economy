"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { check, formString, logActivity, nullable, runAction } from "@/lib/admin/helpers";
import { assertAdmin, assertStaff } from "@/lib/auth";
import { STATIC_PAGES } from "@/lib/constants";
import { CACHE_TAGS } from "@/lib/data/public";
import { DEMO_ARTICLES, DEMO_EDITION } from "@/lib/demo/content";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { slugify } from "@/lib/utils";

const optionalUrl = z
  .string()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Links must start with http:// or https://");

const settingsSchema = z.object({
  contact_email: z.union([z.literal(""), z.string().max(254).pipe(z.email("Enter a valid contact email."))]),
  instagram_url: optionalUrl,
  youtube_url: optionalUrl,
  linkedin_url: optionalUrl,
  x_url: optionalUrl,
  tiktok_url: optionalUrl,
});

export async function saveSiteSettingsAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    const parsed = settingsSchema.safeParse({
      contact_email: formString(formData, "contact_email").toLowerCase(),
      instagram_url: formString(formData, "instagram_url"),
      youtube_url: formString(formData, "youtube_url"),
      linkedin_url: formString(formData, "linkedin_url"),
      x_url: formString(formData, "x_url"),
      tiktok_url: formString(formData, "tiktok_url"),
    });
    if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };

    const supabase = await createServerSupabase();
    const row = Object.fromEntries(Object.entries(parsed.data).map(([k, v]) => [k, nullable(v)]));
    check(await supabase.from("site_settings").upsert({ id: 1, ...row }));
    updateTag(CACHE_TAGS.settings);
    return { ok: true, message: "Site details saved. The public site is updated." };
  });
}

const categorySchema = z.object({
  id: z.union([z.uuid(), z.literal("")]),
  name: z.string().min(1, "Add a topic name.").max(80),
  description: z.string().max(300),
  sort_order: z.coerce.number().int().min(0).max(9999),
});

export async function saveCategoryAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await assertStaff();
    const parsed = categorySchema.safeParse({
      id: formString(formData, "id"),
      name: formString(formData, "name"),
      description: formString(formData, "description"),
      sort_order: formString(formData, "sort_order") || "100",
    });
    if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
    const { id, name, description, sort_order } = parsed.data;

    const supabase = await createServerSupabase();
    if (id) {
      // The slug is kept so existing filter links keep working.
      check(await supabase.from("categories").update({ name, description: nullable(description), sort_order }).eq("id", id));
    } else {
      const slug = slugify(name);
      if (!slug) return { ok: false, message: "Use letters or numbers in the topic name." };
      check(await supabase.from("categories").insert({ name, slug, description: nullable(description), sort_order }));
    }
    updateTag(CACHE_TAGS.categories);
    updateTag(CACHE_TAGS.articles);
    return { ok: true, message: id ? "Topic saved." : "Topic added." };
  });
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    const supabase = await createServerSupabase();
    check(await supabase.from("categories").delete().eq("id", id));
    updateTag(CACHE_TAGS.categories);
    updateTag(CACHE_TAGS.articles);
    return { ok: true };
  });
}

const pageSchema = z.object({
  slug: z.enum(STATIC_PAGES.map((p) => p.slug) as [string, ...string[]]),
  title: z.string().min(1, "Add a page title.").max(120),
  content: z.string().min(1, "The page cannot be empty.").max(50_000),
});

export async function savePageAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    const parsed = pageSchema.safeParse({
      slug: formString(formData, "slug"),
      title: formString(formData, "title"),
      content: formString(formData, "content"),
    });
    if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
    const supabase = await createServerSupabase();
    check(await supabase.from("pages").upsert(parsed.data));
    updateTag(CACHE_TAGS.pages);
    return { ok: true, message: "Page saved. The public site is updated." };
  });
}

export async function addStaffAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    const email = z.string().max(254).pipe(z.email()).safeParse(formString(formData, "email").toLowerCase());
    const role = z.enum(["admin", "editor"]).safeParse(formString(formData, "role"));
    if (!email.success || !role.success) return { ok: false, message: "Enter a valid email address and choose a role." };

    const supabase = await createServerSupabase();
    const result = check(await supabase.rpc("add_staff_member", { p_email: email.data, p_role: role.data }));
    if (result === "user_not_found") {
      return {
        ok: false,
        message:
          "No login exists for that email yet. Create the user first in Supabase (Authentication → Users → Add user), then add them here.",
      };
    }
    return { ok: true, message: result === "updated" ? "Role updated." : "Team member added." };
  });
}

export async function removeStaffAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    if (id === staff.id) return { ok: false, message: "You cannot remove your own access." };
    const supabase = await createServerSupabase();
    check(await supabase.from("admin_users").delete().eq("id", id));
    return { ok: true };
  });
}

/**
 * Inserts the demonstration stories and edition, flagged is_demo, so the
 * design can be reviewed on a connected site. They are labelled "Demo"
 * everywhere, excluded from search engines and removed in one click.
 */
export async function loadDemoContentAction(): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();

    const categories = check(await supabase.from("categories").select("id,slug")) ?? [];
    const categoryId = new Map(categories.map((c) => [c.slug, c.id]));
    const existing = new Set(
      (check(await supabase.from("articles").select("slug").in("slug", DEMO_ARTICLES.map((a) => a.slug))) ?? []).map((a) => a.slug),
    );

    const rows = DEMO_ARTICLES.filter((a) => !existing.has(a.slug)).map((a) => ({
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt,
      content: a.content,
      content_type: a.content_type,
      category_id: categoryId.get(a.category) ?? null,
      geography: a.geography,
      creator_type: a.creator_type,
      is_featured: Boolean(a.is_featured),
      why_it_matters: a.why_it_matters,
      key_takeaways: a.key_takeaways,
      source_name: a.source_name ?? null,
      status: "published",
      published_at: a.published_at,
      is_demo: true,
    }));
    if (rows.length > 0) check(await supabase.from("articles").insert(rows));

    const edition = check(await supabase.from("newsletter_editions").select("id").eq("slug", DEMO_EDITION.slug).maybeSingle());
    if (!edition) {
      check(
        await supabase.from("newsletter_editions").insert({
          title: DEMO_EDITION.title,
          slug: DEMO_EDITION.slug,
          newsletter_type: DEMO_EDITION.newsletter_type,
          subject: DEMO_EDITION.subject,
          preview_text: DEMO_EDITION.preview_text,
          introduction: DEMO_EDITION.introduction,
          content: DEMO_EDITION.content,
          status: "sent",
          sent_at: DEMO_EDITION.sent_at,
          is_demo: true,
        }),
      );
    }

    await logActivity(supabase, staff, "created", "demo_content", null, `${rows.length} demonstration articles`);
    updateTag(CACHE_TAGS.articles);
    updateTag(CACHE_TAGS.editions);
    return {
      ok: true,
      message:
        rows.length > 0
          ? `Loaded ${rows.length} demonstration articles and a sample newsletter edition. They are labelled “Demo” on the site.`
          : "The demonstration content is already loaded.",
    };
  });
}

export async function removeDemoContentAction(): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();
    const removed = check(await supabase.from("articles").delete().eq("is_demo", true).select("id")) ?? [];
    check(await supabase.from("newsletter_editions").delete().eq("is_demo", true));
    await logActivity(supabase, staff, "deleted", "demo_content", null, `${removed.length} demonstration articles`);
    updateTag(CACHE_TAGS.articles);
    updateTag(CACHE_TAGS.editions);
    return { ok: true, message: `Removed ${removed.length} demonstration articles and the sample edition.` };
  });
}
