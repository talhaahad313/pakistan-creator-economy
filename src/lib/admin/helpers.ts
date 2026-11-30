import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { unstable_rethrow } from "next/navigation";
import { AuthError } from "../auth";
import type { ActionResult, StaffUser } from "../types";

/**
 * Wraps the body of a server action so that every failure reaches the form as
 * a readable message instead of an unhandled error. Redirects still work.
 */
export async function runAction<T = undefined>(
  fn: () => Promise<ActionResult<T>>,
): Promise<ActionResult<T>> {
  try {
    return await fn();
  } catch (error) {
    // Let redirect() / notFound() propagate.
    unstable_rethrow(error);
    if (error instanceof AuthError) return { ok: false, message: error.message };
    console.error("[admin action]", error);
    return { ok: false, message: friendlyDbError(error) };
  }
}

/** Translate common Postgres / PostgREST errors into something an editor can act on. */
export function friendlyDbError(error: unknown): string {
  const e = error as { code?: string; message?: string; details?: string } | null;
  const message = e?.message ?? "";
  if (e?.code === "23505") {
    if (/slug/.test(message + (e.details ?? ""))) return "That URL slug is already in use. Choose a different one.";
    if (/email/.test(message + (e.details ?? ""))) return "That email address already exists.";
    return "That value already exists.";
  }
  if (e?.code === "42501") {
    // Raised by our workflow triggers with a human-readable message.
    return /Only an admin/.test(message) ? message : "You do not have permission to do that.";
  }
  if (e?.code === "23514") {
    if (/slug/.test(message)) return "The URL slug can only contain lowercase letters, numbers and hyphens.";
    if (/_url|source_url/.test(message)) return "Links must start with http:// or https://.";
    if (/at least one admin/.test(message)) return "There must be at least one admin.";
    return "One of the values is not allowed. Check the form and try again.";
  }
  if (e?.code === "23503") return "This item is linked to something that no longer exists.";
  if (e?.code === "PGRST116") return "That item could not be found. It may have been deleted.";
  if (/fetch failed|network|ECONNREFUSED|ENOTFOUND/i.test(message)) {
    return "Could not reach the database. Check your connection and try again.";
  }
  return "Something went wrong while saving. Please try again.";
}

/** Throw PostgREST errors so runAction can translate them. */
export function check<T>(result: { data: T; error: unknown }): T {
  if (result.error) throw result.error;
  return result.data;
}

/** Like check(), for queries that must return a row (.single()). */
export function must<T>(result: { data: T; error: unknown }): NonNullable<T> {
  if (result.error) throw result.error;
  if (result.data == null) throw { code: "PGRST116", message: "No row returned" };
  return result.data as NonNullable<T>;
}

export async function logActivity(
  supabase: SupabaseClient,
  staff: StaffUser,
  action: string,
  entityType: string,
  entityId: string | null,
  entityTitle: string | null,
) {
  // The audit trail must never block editorial work, so failures are logged only.
  const { error } = await supabase.from("activity_log").insert({
    actor_id: staff.id,
    actor_email: staff.email,
    action,
    entity_type: entityType,
    entity_id: entityId,
    entity_title: entityTitle ? entityTitle.slice(0, 200) : null,
  });
  if (error) console.error("[activity]", error.message);
}

export function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Empty strings from forms become NULL in the database. */
export function nullable(value: string): string | null {
  return value === "" ? null : value;
}

/** First message per field from a zod error, for inline form errors. */
export function fieldErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
