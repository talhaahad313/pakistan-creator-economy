"use client";

import Link from "next/link";
import { useActionState } from "react";
import { unsubscribeAction, type UnsubscribeState } from "@/app/actions/newsletter";

const initial: UnsubscribeState = { status: "idle", message: "" };

export function UnsubscribeForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(unsubscribeAction, initial);

  if (state.status === "unsubscribed") {
    return (
      <div className="text-[0.9375rem] leading-relaxed">
        <p role="status" className="font-display text-2xl font-extrabold">
          {state.message}
        </p>
        <p className="mt-3 text-slate">Changed your mind?</p>
        <form action={action} className="mt-3">
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="intent" value="resubscribe" />
          <button
            type="submit"
            disabled={pending}
            className="h-11 border border-ink px-5 text-[0.875rem] font-semibold hover:bg-ink hover:text-white disabled:opacity-60"
          >
            {pending ? "Working…" : "Subscribe again"}
          </button>
        </form>
      </div>
    );
  }

  if (state.status === "resubscribed") {
    return (
      <div className="text-[0.9375rem] leading-relaxed">
        <p role="status" className="font-display text-2xl font-extrabold">
          {state.message}
        </p>
        <p className="mt-4">
          <Link href="/" className="font-semibold underline decoration-brand underline-offset-4 hover:text-brand">
            Back to the homepage
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form action={action}>
      <p className="text-[1.0625rem] leading-relaxed">
        Confirm that you want to stop receiving The Creator Brief and The Creator Economy Weekly.
      </p>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="intent" value="unsubscribe" />
      <button
        type="submit"
        disabled={pending}
        className="mt-5 h-12 bg-ink px-6 text-[0.9375rem] font-semibold text-white hover:bg-brand disabled:opacity-60"
      >
        {pending ? "Unsubscribing…" : "Yes, unsubscribe me"}
      </button>
      <p role="alert" className="mt-3 min-h-5 text-sm font-medium text-brand">
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
