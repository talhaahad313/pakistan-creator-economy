"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "../env";

/**
 * Browser client that shares the admin's session. Used only for direct image
 * uploads to Supabase Storage (so large files do not pass through the server).
 * The storage policies still require the user to be staff.
 */
export function createBrowserSupabase() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}
