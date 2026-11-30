"use client";

import { useEffect } from "react";

export default function SiteError({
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
    <div className="site-container pb-28 pt-16 sm:pt-24">
      <div className="mx-auto max-w-[34rem]">
        <p className="kicker text-brand">Something went wrong</p>
        <h1 className="mt-2 font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          This page failed to load.
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate">
          It is a problem on our side. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn btn-primary mt-7"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
