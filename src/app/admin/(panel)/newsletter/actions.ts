"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { check, fieldErrors, logActivity, must, runAction } from "@/lib/admin/helpers";
import { AiError } from "@/lib/ai/provider";
import { suggestNewsletterItem, type NewsletterItemSuggestion } from "@/lib/ai/tasks";
import { AuthError, assertAdmin, assertStaff } from "@/lib/auth";
import { NEWSLETTER_TYPES, type EditionStatus, type NewsletterType } from "@/lib/constants";
import { CACHE_TAGS } from "@/lib/data/public";
import { renderEditionEmail } from "@/lib/email/render";
import { BATCH_SIZE, isEmailConfigured, sendBatch, type OutgoingEmail } from "@/lib/email/send";
import { siteUrl } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult, Edition, EditionBlock } from "@/lib/types";
import { newId, slugify } from "@/lib/utils";

const linkOrPath = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => v === "" || v.startsWith("/") || /^https?:\/\/\S+$/i.test(v), "Links must start with http://, https:// or /");

const blockSchema = z.object({
  id: z.string().min(1).max(80),
  kind: z.enum(["story", "custom"]),
  label: z.string().trim().max(120),
  article_id: z.union([z.uuid(), z.null()]),
  headline: z.string().trim().max(300),
  summary: z.string().trim().max(4000),
  why_it_matters: z.string().trim().max(1500),
  link_url: linkOrPath,
  source_name: z.string().trim().max(200),
  source_url: linkOrPath,
});

const editionSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1, "Give the edition a title.").max(200),
  subject: z.string().trim().max(200),
  preview_text: z.string().trim().max(200),
  introduction: z.string().trim().max(4000),
  content: z.array(blockSchema).max(30),
});

export type EditionInput = z.input<typeof editionSchema>;

const emptyBlock = (label: string, kind: EditionBlock["kind"] = "story"): EditionBlock => ({
  id: newId(),
  kind,
  label,
  article_id: null,
  headline: "",
  summary: "",
  why_it_matters: "",
  link_url: "",
  source_name: "",
  source_url: "",
});

/** Starting structure for each format; editors can add, remove and reorder freely. */
function templateBlocks(type: NewsletterType): EditionBlock[] {
  if (type === "weekly") {
    return [
      ...Array.from({ length: 5 }, () => emptyBlock("This week")),
      emptyBlock("One interview worth watching", "custom"),
      emptyBlock("One practical lesson", "custom"),
      emptyBlock("One useful tool or resource", "custom"),
      emptyBlock("Pakistan creator economy update", "custom"),
      emptyBlock("One to watch", "custom"),
    ];
  }
  return Array.from({ length: 3 }, () => emptyBlock(""));
}

export async function createEditionAction(formData: FormData): Promise<void> {
  const staff = await assertStaff();
  const type = NEWSLETTER_TYPES.find((t) => t.value === formData.get("type"))?.value ?? "creator_brief";
  const supabase = await createServerSupabase();

  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" }).format(new Date());
  const name = type === "weekly" ? "The Creator Economy Weekly" : "The Creator Brief";
  const title = `${name}: ${date}`;
  const slug = `${slugify(title).slice(0, 80)}-${Math.random().toString(36).slice(2, 6)}`;

  const saved = must(
    await supabase
      .from("newsletter_editions")
      .insert({ title, slug, newsletter_type: type, subject: title, content: templateBlocks(type) })
      .select("id")
      .single(),
  );
  await logActivity(supabase, staff, "created", "newsletter_edition", saved.id, title);
  redirect(`/admin/newsletter/${saved.id}`);
}

export type EditionIntent = "save" | "approve" | "unapprove";

/**
 * Save an edition. Editing an approved edition returns it to draft so that
 * what is sent is always exactly what was approved.
 */
export async function saveEditionAction(
  input: EditionInput,
  intent: EditionIntent,
): Promise<ActionResult<{ status: EditionStatus }>> {
  return runAction(async () => {
    const staff = intent === "save" ? await assertStaff() : await assertAdmin();
    const parsed = editionSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the edition.", fieldErrors: fieldErrors(parsed.error.issues) };
    }
    const data = parsed.data;
    const supabase = await createServerSupabase();
    const existing = check(await supabase.from("newsletter_editions").select("id,status,title").eq("id", data.id).maybeSingle());
    if (!existing) return { ok: false, message: "This edition no longer exists." };
    if (existing.status === "sent" || existing.status === "sending") {
      return { ok: false, message: "This edition has been sent and can no longer be changed." };
    }

    const filled = data.content.filter((b) => b.headline || b.summary);
    if (intent === "approve") {
      if (!data.subject) return { ok: false, message: "Add an email subject line before approving.", fieldErrors: { subject: "Required to send." } };
      if (filled.length === 0) return { ok: false, message: "Add at least one story before approving." };
      const unfinished = filled.find((b) => !b.headline || !b.summary);
      if (unfinished) return { ok: false, message: "Every story needs both a headline and a summary before approving." };
    }

    const status: EditionStatus = intent === "approve" ? "approved" : "draft";
    check(
      await supabase
        .from("newsletter_editions")
        .update({
          title: data.title,
          subject: data.subject || null,
          preview_text: data.preview_text || null,
          introduction: data.introduction || null,
          content: data.content,
          status,
          send_error: null,
        })
        .eq("id", data.id),
    );

    if (intent === "approve") await logActivity(supabase, staff, "approved", "newsletter_edition", data.id, data.title);
    else if (existing.status !== "draft") await logActivity(supabase, staff, "updated", "newsletter_edition", data.id, data.title);

    return {
      ok: true,
      data: { status },
      message:
        intent === "approve"
          ? "Approved. It is ready to send."
          : existing.status === "approved" || existing.status === "failed"
            ? "Saved. Because it changed, it is back in draft and needs approving again."
            : "Saved.",
    };
  });
}

export async function deleteEditionAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();
    const edition = check(await supabase.from("newsletter_editions").select("title,status").eq("id", id).maybeSingle());
    if (!edition) return { ok: false, message: "This edition no longer exists." };
    check(await supabase.from("newsletter_editions").delete().eq("id", id));
    await logActivity(supabase, staff, "deleted", "newsletter_edition", null, edition.title);
    if (edition.status === "sent") updateTag(CACHE_TAGS.editions);
    redirect("/admin/newsletter?deleted=1");
  });
}

const emailSchema = z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address."));

/** Send the saved edition to one address so it can be checked in a real inbox. */
export async function sendTestAction(id: string, to: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertStaff();
    if (!isEmailConfigured()) return { ok: false, message: "Email sending is not configured yet." };
    const email = emailSchema.safeParse(to);
    if (!email.success) return { ok: false, message: email.error.issues[0]?.message ?? "Enter a valid email address." };

    const supabase = await createServerSupabase();
    const edition = check(await supabase.from("newsletter_editions").select("*").eq("id", id).maybeSingle()) as Edition | null;
    if (!edition) return { ok: false, message: "This edition no longer exists." };

    const rendered = renderEditionEmail(edition, { siteUrl, unsubscribeUrl: `${siteUrl}/unsubscribe`, isTest: true });
    const result = await sendBatch([{ to: email.data, subject: `[Test] ${rendered.subject}`, html: rendered.html, text: rendered.text }]);
    if (!result.ok) return { ok: false, message: result.error };

    await logActivity(supabase, staff, "test_sent", "newsletter_edition", id, edition.title);
    return { ok: true, message: `Test sent to ${email.data}. It shows the last saved version.` };
  });
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Send an approved edition to every active subscriber.
 *
 * Safe to run again after a failure: each successful delivery is recorded in
 * newsletter_deliveries, and people already recorded as sent are skipped, so
 * nobody receives the same edition twice.
 */
export async function sendEditionAction(id: string): Promise<ActionResult<{ status: EditionStatus }>> {
  return runAction(async () => {
    const staff = await assertAdmin();
    if (!isEmailConfigured()) return { ok: false, message: "Email sending is not configured yet." };

    const supabase = await createServerSupabase();
    const edition = check(await supabase.from("newsletter_editions").select("*").eq("id", id).maybeSingle()) as Edition | null;
    if (!edition) return { ok: false, message: "This edition no longer exists." };
    if (edition.status === "sent") return { ok: false, message: "This edition has already been sent." };
    if (!["approved", "failed", "sending"].includes(edition.status)) {
      return { ok: false, message: "Approve this edition before sending it." };
    }

    // Everyone currently subscribed (consent is a condition of that status).
    const subscribers: { id: string; email: string; unsubscribe_token: string }[] = [];
    for (let from = 0; ; from += 1000) {
      const page =
        check(
          await supabase
            .from("newsletter_subscribers")
            .select("id,email,unsubscribe_token")
            .eq("status", "subscribed")
            .eq("consent", true)
            .order("subscribed_at")
            .range(from, from + 999),
        ) ?? [];
      subscribers.push(...page);
      if (page.length < 1000) break;
    }
    if (subscribers.length === 0) {
      return { ok: false, message: "There are no active subscribers to send to yet." };
    }

    const alreadySent = new Set<string>();
    for (let from = 0; ; from += 1000) {
      const page =
        check(
          await supabase
            .from("newsletter_deliveries")
            .select("subscriber_id")
            .eq("edition_id", id)
            .eq("status", "sent")
            .range(from, from + 999),
        ) ?? [];
      for (const row of page) alreadySent.add(row.subscriber_id);
      if (page.length < 1000) break;
    }

    const pending = subscribers.filter((s) => !alreadySent.has(s.id));

    check(
      await supabase
        .from("newsletter_editions")
        .update({ status: "sending", recipients_count: subscribers.length, send_error: null })
        .eq("id", id),
    );

    let delivered = alreadySent.size;
    let failed = 0;
    let lastError = "";

    for (let i = 0; i < pending.length; i += BATCH_SIZE) {
      const batch = pending.slice(i, i + BATCH_SIZE);
      const emails: OutgoingEmail[] = batch.map((subscriber) => {
        const unsubscribeUrl = `${siteUrl}/unsubscribe?token=${subscriber.unsubscribe_token}`;
        const rendered = renderEditionEmail(edition, { siteUrl, unsubscribeUrl });
        return {
          to: subscriber.email,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          headers: {
            "List-Unsubscribe": `<${siteUrl}/api/unsubscribe?token=${subscriber.unsubscribe_token}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        };
      });

      // The key makes a repeated request for the same batch a no-op at the provider.
      const result = await sendBatch(emails, `edition-${id}-${batch[0].id}-${batch.length}`);

      if (result.ok) {
        delivered += batch.length;
        check(
          await supabase.from("newsletter_deliveries").upsert(
            batch.map((s, index) => ({ edition_id: id, subscriber_id: s.id, status: "sent", provider_id: result.ids[index], error: null })),
            { onConflict: "edition_id,subscriber_id" },
          ),
        );
      } else {
        failed += batch.length;
        lastError = result.error;
        await supabase.from("newsletter_deliveries").upsert(
          batch.map((s) => ({ edition_id: id, subscriber_id: s.id, status: "failed", error: result.error.slice(0, 500) })),
          { onConflict: "edition_id,subscriber_id" },
        );
        // A rejected key or unverified domain will fail every batch: stop now.
        if (result.fatal) {
          failed += pending.length - (i + batch.length);
          break;
        }
      }

      await supabase.from("newsletter_editions").update({ delivered_count: delivered, failed_count: failed }).eq("id", id);
      if (i + BATCH_SIZE < pending.length) await pause(600);
    }

    const status: EditionStatus = failed === 0 ? "sent" : "failed";
    check(
      await supabase
        .from("newsletter_editions")
        .update({
          status,
          delivered_count: delivered,
          failed_count: failed,
          send_error: failed === 0 ? null : lastError.slice(0, 500),
        })
        .eq("id", id),
    );

    await logActivity(supabase, staff, "sent", "newsletter_edition", id, edition.title);
    if (status === "sent") updateTag(CACHE_TAGS.editions);

    return status === "sent"
      ? { ok: true, data: { status }, message: `Sent to ${delivered} ${delivered === 1 ? "subscriber" : "subscribers"}.` }
      : {
          ok: false,
          message: `${delivered} delivered, ${failed} not sent. ${lastError} Press "Resume sending" to try the remaining subscribers; nobody will be emailed twice.`,
        };
  });
}

export type SuggestResult = { ok: true; data: NewsletterItemSuggestion } | { ok: false; message: string };

/** AI suggestion for one story block, based on the linked article. Returns text only. */
export async function suggestBlockAction(articleId: string): Promise<SuggestResult> {
  try {
    await assertStaff();
    const supabase = await createServerSupabase();
    const { data: article } = await supabase
      .from("articles")
      .select("title,excerpt,content,why_it_matters,key_takeaways,source_name")
      .eq("id", articleId)
      .maybeSingle();
    if (!article) return { ok: false, message: "The linked article could not be found." };
    return { ok: true, data: await suggestNewsletterItem({ article: { ...article, key_takeaways: article.key_takeaways ?? [] } }) };
  } catch (error) {
    if (error instanceof AiError || error instanceof AuthError) return { ok: false, message: error.message };
    console.error("[newsletter ai]", error);
    return { ok: false, message: "The AI assistant failed unexpectedly. Please try again." };
  }
}
