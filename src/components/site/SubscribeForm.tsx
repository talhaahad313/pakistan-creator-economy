"use client";

import { useActionState, useId } from "react";
import { subscribeAction, type SubscribeState } from "@/app/actions/newsletter";
import { CONSENT_TEXT } from "@/lib/constants";
import { cn } from "@/lib/utils";

const initial: SubscribeState = { status: "idle", message: "" };

export function SubscribeForm({
  tone = "light",
  source = "website",
  className,
}: {
  tone?: "light" | "dark";
  source?: string;
  className?: string;
}) {
  const [state, action, pending] = useActionState(subscribeAction, initial);
  const id = useId();
  const dark = tone === "dark";

  if (state.status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "border-l-2 border-brand py-1 pl-4 text-[0.9375rem] font-medium",
          dark ? "text-white" : "text-ink",
          className,
        )}
      >
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className={className} noValidate>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-0">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-describedby={`${id}-consent ${id}-error`}
          aria-invalid={state.status === "error" || undefined}
          className={cn(
            "h-12 min-w-0 flex-1 border px-4 text-base outline-none placeholder:text-stone focus:border-brand",
            dark ? "border-white/30 bg-transparent text-white" : "border-ink bg-white text-ink",
          )}
        />
        {/* Honeypot field, hidden from people and assistive technology. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <input type="hidden" name="source" value={source} />
        <button
          type="submit"
          disabled={pending}
          className="h-12 shrink-0 bg-brand px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70"
        >
          {pending ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p
        id={`${id}-error`}
        role="alert"
        className={cn("mt-2 min-h-5 text-sm font-medium", dark ? "text-[#ff9aa0]" : "text-brand")}
      >
        {state.status === "error" ? state.message : ""}
      </p>
      <p id={`${id}-consent`} className={cn("text-xs leading-relaxed", dark ? "text-white/60" : "text-slate")}>
        {CONSENT_TEXT}
      </p>
    </form>
  );
}
