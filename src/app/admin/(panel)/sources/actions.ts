"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { check, fieldErrors, formString, logActivity, must, nullable, runAction } from "@/lib/admin/helpers";
import { assertAdmin, assertStaff } from "@/lib/auth";
import { GEOGRAPHIES, PRIORITIES, SOURCE_STATUSES, SOURCE_TYPES } from "@/lib/constants";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";

const optionalUrl = z
  .string()
  .max(2000)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Links must start with http:// or https://");

const sourceSchema = z.object({
  id: z.union([z.uuid(), z.literal("")]),
  name: z.string().min(1, "Add the source's name.").max(160),
  website_url: optionalUrl,
  rss_url: optionalUrl,
  geography: z.union([z.enum(GEOGRAPHIES.map((g) => g.value) as [string, ...string[]]), z.literal("")]),
  source_type: z.enum(SOURCE_TYPES.map((t) => t.value) as [string, ...string[]]),
  topics: z.string().max(500),
  priority: z.enum(PRIORITIES.map((p) => p.value) as [string, ...string[]]),
  status: z.enum(SOURCE_STATUSES.map((s) => s.value) as [string, ...string[]]),
  notes: z.string().max(4000),
});

export async function saveSourceAction(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertStaff();
    const parsed = sourceSchema.safeParse({
      id: formString(formData, "id"),
      name: formString(formData, "name"),
      website_url: formString(formData, "website_url"),
      rss_url: formString(formData, "rss_url"),
      geography: formString(formData, "geography"),
      source_type: formString(formData, "source_type"),
      topics: formString(formData, "topics"),
      priority: formString(formData, "priority"),
      status: formString(formData, "status"),
      notes: formString(formData, "notes"),
    });
    if (!parsed.success) {
      return { ok: false, message: "Some fields need attention.", fieldErrors: fieldErrors(parsed.error.issues) };
    }
    const { id, topics, ...rest } = parsed.data;
    const row = {
      name: rest.name,
      website_url: nullable(rest.website_url),
      rss_url: nullable(rest.rss_url),
      geography: nullable(rest.geography),
      source_type: rest.source_type,
      topics: [...new Set(topics.split(",").map((t) => t.trim()).filter(Boolean))].slice(0, 20),
      priority: rest.priority,
      status: rest.status,
      notes: nullable(rest.notes),
    };

    const supabase = await createServerSupabase();
    if (id) {
      check(await supabase.from("sources").update(row).eq("id", id));
      await logActivity(supabase, staff, "updated", "source", id, row.name);
      return { ok: true, message: "Source saved." };
    }
    const saved = must(await supabase.from("sources").insert(row).select("id").single());
    await logActivity(supabase, staff, "created", "source", saved.id, row.name);
    redirect("/admin/sources?saved=1");
  });
}

export async function deleteSourceAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    const staff = await assertAdmin();
    const supabase = await createServerSupabase();
    const source = check(await supabase.from("sources").select("name").eq("id", id).maybeSingle());
    check(await supabase.from("sources").delete().eq("id", id));
    await logActivity(supabase, staff, "deleted", "source", null, source?.name ?? null);
    redirect("/admin/sources?deleted=1");
  });
}
