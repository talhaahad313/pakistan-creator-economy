import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "../env";

let client: SupabaseClient | null = null;

/**
 * Cookie-less client for public, cacheable reads and for the public RPCs
 * (subscribe / unsubscribe). It always acts as the anonymous role, so Row
 * Level Security limits it to published content regardless of who is browsing.
 *
 * Returns null when Supabase is not configured.
 */
export function getPublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  client ??= createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}
