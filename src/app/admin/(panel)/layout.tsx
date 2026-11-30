import Link from "next/link";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { Notice } from "@/components/admin/ui";
import { Logo } from "@/components/site/Logo";
import { getSessionState } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { signOutAction } from "../actions";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-60 shrink-0 flex-col bg-ink text-white lg:flex">
        <div className="px-5 pb-5 pt-6">
          <Logo inverted size="sm" href="/admin" />
          <p className="mt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/50">
            Editorial dashboard
          </p>
        </div>
        <nav aria-label="Admin" className="flex-1 px-3">
          <Suspense>
            <AdminNav orientation="vertical" />
          </Suspense>
        </nav>
        <div className="border-t border-white/15 p-4">
          <Suspense fallback={<div className="h-10" />}>
            <UserPanel />
          </Suspense>
        </div>
      </aside>

      {/* Top bar (phone and tablet) */}
      <header className="bg-ink text-white lg:hidden">
        <div className="flex items-center justify-between px-4 pb-1 pt-3">
          <Logo inverted size="sm" href="/admin" />
          <form action={signOutAction}>
            <button type="submit" className="text-xs font-medium text-white/70 hover:text-white">
              Sign out
            </button>
          </form>
        </div>
        <nav aria-label="Admin">
          <Suspense>
            <AdminNav orientation="horizontal" />
          </Suspense>
        </nav>
      </header>

      <div className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-[76rem] px-4 py-6 sm:px-8 sm:py-8">
          {isSupabaseConfigured ? children : <SetupRequired />}
        </div>
      </div>
    </div>
  );
}

async function UserPanel() {
  const state = await getSessionState();
  if (state.status !== "staff") return null;
  return (
    <div>
      <p className="truncate text-[0.8125rem] font-medium" title={state.staff.email}>
        {state.staff.full_name || state.staff.email}
      </p>
      <p className="text-[0.6875rem] uppercase tracking-[0.08em] text-white/50">{state.staff.role}</p>
      <div className="mt-3 flex items-center gap-3 text-xs">
        <Link href="/" target="_blank" className="text-white/70 hover:text-white">
          View site ↗
        </Link>
        <form action={signOutAction}>
          <button type="submit" className="text-white/70 hover:text-white">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

function SetupRequired() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-[1.75rem] font-semibold tracking-[-0.015em]">Connect the database</h1>
      <p className="mt-2 text-sm text-slate">
        The dashboard stores everything in Supabase. Until it is connected, the public site shows
        demonstration content and the dashboard is unavailable.
      </p>
      <Notice tone="warning" title="Supabase is not configured" className="mt-5">
        <ol className="mt-1 list-decimal space-y-1 pl-4">
          <li>Create a project at supabase.com.</li>
          <li>
            Run <code>supabase/setup.sql</code> in the project&apos;s SQL Editor.
          </li>
          <li>
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to{" "}
            <code>.env.local</code> (and to Vercel).
          </li>
          <li>Create your user in Supabase Auth and add it to the staff list.</li>
        </ol>
        <p className="mt-2">
          Full instructions are in <code>README.md</code>.
        </p>
      </Notice>
    </div>
  );
}
