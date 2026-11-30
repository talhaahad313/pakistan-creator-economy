"use server";

import { z } from "zod";
import { check, runAction } from "@/lib/admin/helpers";
import { assertAdmin } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import type { ActionResult } from "@/lib/types";

const idSchema = z.uuid();

/** Admin unsubscribes someone on request. They can re-subscribe themselves later. */
export async function unsubscribeSubscriberAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    if (!idSchema.safeParse(id).success) return { ok: false, message: "Unknown subscriber." };
    const supabase = await createServerSupabase();
    check(
      await supabase
        .from("newsletter_subscribers")
        .update({ status: "unsubscribed", unsubscribed_at: new Date().toISOString() })
        .eq("id", id),
    );
    return { ok: true, message: "Unsubscribed." };
  });
}

/** Permanently removes a subscriber's record (for erasure requests). */
export async function deleteSubscriberAction(id: string): Promise<ActionResult> {
  return runAction(async () => {
    await assertAdmin();
    if (!idSchema.safeParse(id).success) return { ok: false, message: "Unknown subscriber." };
    const supabase = await createServerSupabase();
    check(await supabase.from("newsletter_subscribers").delete().eq("id", id));
    return { ok: true, message: "Subscriber record deleted." };
  });
}
