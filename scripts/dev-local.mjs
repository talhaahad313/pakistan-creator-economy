#!/usr/bin/env node
/**
 * npm run dev:local
 *
 * Starts the local Supabase stand-in and Next.js together, so the public site
 * and the full admin dashboard run on this computer with no accounts.
 * Development only. See scripts/local-supabase.mjs.
 */
import { spawn } from "node:child_process";
import { LOCAL_ANON_KEY, LOCAL_URL, startLocalSupabase } from "./local-supabase.mjs";

const local = await startLocalSupabase();

const next = spawn("npx", ["next", "dev", ...process.argv.slice(2)], {
  stdio: "inherit",
  env: {
    ...process.env,
    // These override anything in .env.local for this process only.
    NEXT_PUBLIC_SUPABASE_URL: LOCAL_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: LOCAL_ANON_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    // Newsletter "sends" go to a local outbox folder (.local-supabase/outbox/)
    // instead of real inboxes. Nothing leaves this computer.
    RESEND_API_URL: `${LOCAL_URL}/outbox`,
    RESEND_API_KEY: "local-outbox",
    NEWSLETTER_FROM_EMAIL: "Pakistan Creator Economy <newsletter@local.test>",
  },
});

const stop = async () => {
  next.kill("SIGINT");
  await local.close().catch(() => {});
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", async (code) => {
  await local.close().catch(() => {});
  process.exit(code ?? 0);
});
