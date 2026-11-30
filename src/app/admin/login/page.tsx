import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Notice } from "@/components/admin/ui";
import { Logo } from "@/components/site/Logo";
import { getSessionState } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <div className="flex flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Logo href={null} />
          <p className="mt-3 text-[0.8125rem] text-slate">Editorial dashboard</p>
        </div>
        <div className="border border-rule bg-white p-6">
          <Suspense fallback={<div className="h-56 animate-pulse bg-mist" aria-busy />}>
            <LoginContent searchParams={searchParams} />
          </Suspense>
        </div>
        <p className="mt-5 text-center text-xs text-slate">
          <Link href="/" className="hover:text-ink">
            ← Back to the public site
          </Link>
        </p>
      </div>
    </div>
  );
}

async function LoginContent({ searchParams }: Pick<PageProps<"/admin/login">, "searchParams">) {
  const [params, state] = await Promise.all([searchParams, getSessionState()]);
  const next = typeof params.next === "string" ? params.next : "";

  if (state.status === "staff") redirect("/admin");

  if (state.status === "unconfigured") {
    return (
      <Notice tone="warning" title="The database is not connected">
        Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to{" "}
        <code>.env.local</code> (or to Vercel) and restart. See <code>README.md</code> for the setup steps.
      </Notice>
    );
  }

  return (
    <>
      <h1 className="font-display text-2xl font-semibold tracking-[-0.01em]">Sign in</h1>
      {state.status === "not_staff" && (
        <Notice tone="error" className="mt-4">
          {state.email || "This account"} is signed in but is not on the staff list. Ask an admin to add you
          in Settings, or sign in with a different account.
        </Notice>
      )}
      <LoginForm next={next} />
    </>
  );
}
