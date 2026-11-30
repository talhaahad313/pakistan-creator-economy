"use client";

import { useEffect } from "react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-xl border border-[#f0c5c8] bg-white p-6">
      <h1 className="font-display text-2xl font-semibold">This page could not be loaded</h1>
      <p className="mt-2 text-sm text-slate">
        The dashboard could not read from the database. If you have just connected Supabase, check that{" "}
        <code>supabase/setup.sql</code> has been run. Otherwise try again.
      </p>
      {error.digest && <p className="mt-2 text-xs text-slate">Reference: {error.digest}</p>}
      <button
        type="button"
        onClick={reset}
        className="mt-4 h-9 rounded-[2px] bg-ink px-4 text-[0.8125rem] font-semibold text-white hover:bg-black"
      >
        Try again
      </button>
    </div>
  );
}
