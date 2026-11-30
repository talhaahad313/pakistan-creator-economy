"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { check, formString, logActivity, must, runAction } from "@/lib/admin/helpers";
import { AiError } from "@/lib/ai/provider";
import { generateCarouselOutline } from "@/lib/ai/tasks";
import { assertAdmin, assertStaff } from "@/lib/auth";
import {
  CAROUSEL_MAX_SLIDES,
  CAROUSEL_MIN_SLIDES,
  CAROUSEL_TEMPLATES,
  SLIDE_BACKGROUNDS,
  SLIDE_TYPES,
  type CarouselTemplate,
  type SlideBackground,
  type SlideType,
} from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";
import { markdownToText, truncate } from "@/lib/utils";

type SlideDraft = { slide_type: SlideType; headline: string; body: string; background_style: SlideBackground };

const DEFAULT_HASHTAGS = "#CreatorEconomy #PakistanCreators #ContentCreators #CreatorBusiness";

/** Consistent look: dark cover, red "why it matters" slide, dark closing slide. */
function styleFor(type: SlideType, index: number): SlideBackground {
  if (type === "cover") return "dark";
  if (type === "pakistan") return "brand";
  if (type === "cta") return "dark";
  return index % 2 === 0 ? "mist" : "light";
}

type ArticleForCarousel = {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  why_it_matters: string | null;
  key_takeaways: string[] | null;
  source_name: string | null;
};

/**
 * Builds a first outline from the article's own fields, with no AI involved.
 * Used when the AI assistant is not configured or the editor prefers to start
 * from the article as written.
 */
function scaffoldSlides(article: ArticleForCarousel, count: number): SlideDraft[] {
  const takeaways = (article.key_takeaways ?? []).filter(Boolean);
  // Fall back to the article's section headings, then its opening paragraphs.
  const headings = [...(article.content ?? "").matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1].replace(/^\d+[.)]\s*/, "").trim());
  const paragraphs = markdownToText(article.content)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 60 && !p.startsWith("Demonstration content"));

  const middleCount = Math.max(0, count - (count >= 5 ? 4 : 2));
  const points: SlideDraft[] = [];
  for (let i = 0; i < middleCount; i++) {
    const takeaway = takeaways[i];
    const heading = headings[i];
    const paragraph = paragraphs[i + 1] ?? paragraphs[i];
    points.push({
      slide_type: "point",
      headline: truncate(takeaway ?? heading ?? `Point ${i + 1}`, 110),
      body: takeaway && heading ? truncate(heading, 200) : takeaway || !paragraph ? "" : truncate(paragraph, 220),
      background_style: "light",
    });
  }

  const slides: SlideDraft[] = [
    { slide_type: "cover", headline: truncate(article.title, 130), body: "", background_style: "dark" },
  ];
  if (count >= 5) {
    slides.push({
      slide_type: "context",
      headline: "What happened",
      body: truncate(article.excerpt || paragraphs[0] || "", 300),
      background_style: "light",
    });
  }
  slides.push(...points);
  if (count >= 5) {
    slides.push({
      slide_type: "pakistan",
      headline: "Why it matters",
      body: truncate(article.why_it_matters || "Add why this matters for creators in Pakistan.", 300),
      background_style: "brand",
    });
  }
  slides.push({
    slide_type: "cta",
    headline: "Read the full breakdown",
    body: "Follow for creator economy news and playbooks, written for Pakistan.",
    background_style: "dark",
  });

  return slides.slice(0, count).map((s, i) => ({ ...s, background_style: styleFor(s.slide_type, i) }));
}

function blankSlides(count: number): SlideDraft[] {
  return Array.from({ length: count }, (_, i): SlideDraft => {
    const type: SlideType = i === 0 ? "cover" : i === count - 1 ? "cta" : "point";
    return { slide_type: type, headline: i === 0 ? "Your headline" : "", body: "", background_style: styleFor(type, i) };
  });
}

const createSchema = z.object({
  mode: z.enum(["ai", "scaffold", "blank"]),
  article_id: z.union([z.uuid(), z.literal("")]),
  template: z.enum(CAROUSEL_TEMPLATES.map((t) => t.value) as [string, ...string[]]),
  slide_count: z.coerce.number().int().min(CAROUSEL_MIN_SLIDES).max(CAROUSEL_MAX_SLIDES),
  title: z.string().max(200),
});

export async function createCarouselAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertStaff();
    const parsed = createSchema.safeParse({
      mode: formString(formData, "mode"),
      article_id: formString(formData, "article_id"),
      template: formString(formData, "template"),
      slide_count: formString(formData, "slide_count"),
      title: formString(formData, "title"),
    });
    if (!parsed.success) return { ok: false, message: "Check the form and try again." };
    const { mode, article_id, template, slide_count } = parsed.data;

    const supabase = await createServerSupabase();
    let article: ArticleForCarousel | null = null;
    if (mode !== "blank") {
      if (!article_id) return { ok: false, message: "Choose an article to build the carousel from." };
      const found = check(
        await supabase
          .from("articles")
          .select("id,title,excerpt,content,why_it_matters,key_takeaways,source_name,status")
          .eq("id", article_id)
          .maybeSingle(),
      );
      if (!found) return { ok: false, message: "That article could not be found." };
      // Carousels are only made from content an admin has signed off.
      if (!["approved", "published"].includes(found.status)) {
        return { ok: false, message: "Carousels can only be made from approved or published articles." };
      }
      article = found;
    }

    let slides: SlideDraft[];
    let caption = "";
    let hashtags = DEFAULT_HASHTAGS;
    let aiAssisted = false;

    if (mode === "ai" && article) {
      try {
        const outline = await generateCarouselOutline({
          article: { ...article, key_takeaways: article.key_takeaways ?? [] },
          template: template as CarouselTemplate,
          slideCount: slide_count,
        });
        const allowed = new Set<string>(SLIDE_TYPES.map((s) => s.value));
        slides = outline.slides.slice(0, CAROUSEL_MAX_SLIDES).map((s, i) => {
          const type = (allowed.has(s.slide_type) ? s.slide_type : "point") as SlideType;
          return { slide_type: type, headline: s.headline.slice(0, 300), body: s.body.slice(0, 600), background_style: styleFor(type, i) };
        });
        caption = outline.caption;
        hashtags = outline.hashtags || DEFAULT_HASHTAGS;
        aiAssisted = true;
      } catch (error) {
        if (error instanceof AiError) return { ok: false, message: error.message };
        throw error;
      }
    } else if (article) {
      slides = scaffoldSlides(article, slide_count);
      caption = [article.title, article.excerpt, "Read the full story: link in bio."].filter(Boolean).join("\n\n");
    } else {
      slides = blankSlides(slide_count);
    }

    const title = parsed.data.title || article?.title || "Untitled carousel";
    const project = must(
      await supabase
        .from("carousel_projects")
        .insert({
          article_id: article?.id ?? null,
          title: title.slice(0, 200),
          template,
          caption,
          hashtags,
          ai_assisted: aiAssisted,
        })
        .select("id")
        .single(),
    );
    check(await supabase.rpc("replace_carousel_slides", { p_carousel_id: project.id, p_slides: slides }));
    await logActivity(supabase, staff, "created", "carousel", project.id, title);
    redirect(`/admin/carousels/${project.id}?created=1`);
  });
}

const slideSchema = z.object({
  slide_type: z.enum(SLIDE_TYPES.map((s) => s.value) as [string, ...string[]]),
  headline: z.string().max(300),
  body: z.string().max(600),
  background_style: z.enum(SLIDE_BACKGROUNDS.map((s) => s.value) as [string, ...string[]]),
  image_url: z.union([z.string().max(2000).regex(/^https?:\/\/\S+$/i, "Image links must start with https://"), z.literal(""), z.null()]),
});

const carouselSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1, "Give the carousel a title.").max(200),
  template: z.enum(CAROUSEL_TEMPLATES.map((t) => t.value) as [string, ...string[]]),
  caption: z.string().max(2200, "Instagram captions are limited to 2,200 characters."),
  hashtags: z.string().max(600),
  slides: z.array(slideSchema).min(1, "Add at least one slide.").max(20, "Instagram allows up to 20 slides."),
});

export type CarouselInput = z.input<typeof carouselSchema>;
export type CarouselIntent = "save" | "approve" | "unapprove";

export async function saveCarouselAction(
  input: CarouselInput,
  intent: CarouselIntent,
): Promise<ActionResult<{ status: "draft" | "approved" }>> {
  return runAction(async () => {
    const staff = intent === "save" ? await assertStaff() : await assertAdmin();
    const parsed = carouselSchema.safeParse(input);
    if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the carousel." };
    const data = parsed.data;

    if (intent === "approve" && data.slides.some((s) => !s.headline.trim() && !s.body.trim())) {
      return { ok: false, message: "Every slide needs some text before the carousel can be approved." };
    }

    const supabase = await createServerSupabase();
    const existing = check(await supabase.from("carousel_projects").select("id,status").eq("id", data.id).maybeSingle());
    if (!existing) return { ok: false, message: "This carousel no longer exists." };

    // Any edit to an approved carousel sends it back to draft.
    const status = intent === "approve" ? "approved" : "draft";
    if (existing.status === "approved" && status === "draft") await assertAdmin();

    check(
      await supabase
        .from("carousel_projects")
        .update({ title: data.title, template: data.template, caption: data.caption, hashtags: data.hashtags, status })
        .eq("id", data.id),
    );
    check(
      await supabase.rpc("replace_carousel_slides", {
        p_carousel_id: data.id,
        p_slides: data.slides.map((s) => ({ ...s, image_url: s.image_url || null })),
      }),
    );

    if (intent === "approve") await logActivity(supabase, staff, "approved", "carousel", data.id, data.title);
    return {
      ok: true,
      data: { status },
      message:
        intent === "approve"
          ? "Approved. Export the slides and post them on Instagram."
          : existing.status === "approved"
            ? "Saved. Because it changed, it is back in draft and needs approving again."
            : "Saved.",
    };
  });
}

export async function deleteCarouselAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();
    const project = check(await supabase.from("carousel_projects").select("title").eq("id", id).maybeSingle());
    check(await supabase.from("carousel_projects").delete().eq("id", id));
    await logActivity(supabase, staff, "deleted", "carousel", null, project?.title ?? null);
    redirect("/admin/carousels?deleted=1");
  });
}

/** Records an export in the activity log. The export itself happens in the browser. */
export async function logCarouselExportAction(id: string, title: string): Promise<void> {
  try {
    const staff = await assertStaff();
    const supabase = await createServerSupabase();
    await logActivity(supabase, staff, "exported", "carousel", id, title);
  } catch {
    // Logging must never interrupt a download.
  }
}
