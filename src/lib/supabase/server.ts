import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "../env";

/**
 * Supabase client bound to the signed-in user's session cookies. Use it for
 * everything in /admin: queries run as that user, so Row Level Security and
 * the workflow triggers apply to every read and write.
 *
 * Throws if Supabase is not configured; callers in /admin are only reached
 * after the layout has checked that it is.
 */
export async function createServerSupabase() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
  }
  // Admin data is always rendered at request time: never prerendered and
  // never included in a prefetch. (The auth client also reads the clock to
  // check token expiry, which is only valid at request time.)
  await connection();
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called while rendering a Server Component, where cookies are
          // read-only. Safe to ignore: src/proxy.ts refreshes the session.
        }
      },
    },
  });
}
