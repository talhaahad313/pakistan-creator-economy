"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { STYLE_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * PREVIEW ONLY. The bar at the top of every public page that switches between
 * the six looks. Remove it (and src/app/style) once a look has been chosen.
 */
export function StyleSwitcher() {
  return (
    <Suspense fallback={<Bar pathname={null} />}>
      <Current />
    </Suspense>
  );
}

function Current() {
  return <Bar pathname={usePathname()} />;
}

function Bar({ pathname }: { pathname: string | null }) {
  // Anything outside /style/<n> is the real site, which is style 6.
  const active = pathname === null ? null : Number(pathname.match(/^\/style\/(\d)/)?.[1] ?? 6);
  const current = STYLE_OPTIONS.find((s) => s.n === active);

  return (
    <nav aria-label="Design styles" className="sticky top-0 z-50 bg-[#111] font-sans text-white">
      <div className="mx-auto flex max-w-[78rem] items-center gap-3 px-4 py-2 sm:px-8">
        {/* Nine buttons need the full width of a phone, so the label waits for wider screens. */}
        <span className="hidden shrink-0 text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-white/60 sm:inline">
          Style
        </span>
        <ul className="flex flex-1 justify-between gap-1 overflow-x-auto sm:justify-start sm:gap-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STYLE_OPTIONS.map((style) => (
            <li key={style.n}>
              <Link
                href={style.href}
                aria-current={style.n === active ? "page" : undefined}
                aria-label={`Style ${style.n}: ${style.name}`}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full text-[0.8125rem] font-bold transition-colors",
                  style.n === active ? "bg-lime text-ink" : "bg-white/10 text-white hover:bg-white/20",
                )}
              >
                {style.n}
              </Link>
            </li>
          ))}
        </ul>
        {current && (
          <p className="hidden shrink-0 text-xs text-white/60 md:block">
            <span className="font-semibold text-white">{current.name}</span>
            {current.n === 6 ? " · the full working site" : " · homepage preview, sample content"}
          </p>
        )}
      </div>
    </nav>
  );
}
