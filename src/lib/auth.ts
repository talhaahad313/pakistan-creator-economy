import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isSupabaseConfigured } from "./env";
import { createServerSupabase } from "./supabase/server";
import type { StaffUser } from "./types";

/**
 * Data Access Layer for authentication and authorisation.
 *
 * Every admin page and every server action calls requireStaff() or
 * requireAdmin() before touching data. Do not rely on the layout, the proxy
 * or hidden buttons for access control: they improve the experience, these
 * functions (and Row Level Security underneath) enforce it.
 */

export type SessionState =
  | { status: "unconfigured" }
  | { status: "signed_out" }
  | { status: "not_staff"; email: string }
  | { status: "staff"; staff: StaffUser };

/** Resolved once per request, however many components ask. */
export const getSessionState = cache(async (): Promise<SessionState> => {
  if (!isSupabaseConfigured) return { status: "unconfigured" };

  const supabase = await createServerSupabase();
  // getUser() validates the session with the Auth server; it does not trust
  // the cookie contents.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "signed_out" };

  const { data: staff } = await supabase
    .from("admin_users")
    .select("id,email,full_name,role")
    .eq("id", user.id)
    .maybeSingle();

  if (!staff) return { status: "not_staff", email: user.email ?? "" };
  return { status: "staff", staff: staff as StaffUser };
});

export async function getStaff(): Promise<StaffUser | null> {
  const state = await getSessionState();
  return state.status === "staff" ? state.staff : null;
}

/** For pages: redirects to the login screen unless the user is staff. */
export async function requireStaff(): Promise<StaffUser> {
  const state = await getSessionState();
  if (state.status === "staff") return state.staff;
  if (state.status === "not_staff") redirect("/admin/login?reason=not_staff");
  redirect("/admin/login");
}

/** For admin-only pages. Editors are sent back to the dashboard. */
export async function requireAdmin(): Promise<StaffUser> {
  const staff = await requireStaff();
  if (staff.role !== "admin") redirect("/admin?reason=admin_only");
  return staff;
}

export class AuthError extends Error {}

/** For server actions: throws instead of redirecting so forms can show a message. */
export async function assertStaff(): Promise<StaffUser> {
  const staff = await getStaff();
  if (!staff) throw new AuthError("Your session has expired. Please sign in again.");
  return staff;
}

export async function assertAdmin(): Promise<StaffUser> {
  const staff = await assertStaff();
  if (staff.role !== "admin") throw new AuthError("Only an admin can do that.");
  return staff;
}
