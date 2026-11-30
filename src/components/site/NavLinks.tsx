"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * On phones the row shows the sections only, so all of them fit without
 * scrolling; the newsletter is the Subscribe button beside the logo.
 */
const itemsFor = (sectionsOnly: boolean) =>
  sectionsOnly ? NAV_ITEMS.filter((item) => item.href !== "/newsletter") : NAV_ITEMS;

/** One link per section, then the newsletter. Do not add tabs for future products. */
export function NavLinks({ sectionsOnly = false }: { sectionsOnly?: boolean }) {
  const pathname = usePathname();
  const items = itemsFor(sectionsOnly);
  return (
    <>
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative shrink-0 whitespace-nowrap py-3 text-[0.9375rem] font-medium transition-colors hover:text-ink",
              active ? "text-ink" : "text-slate",
            )}
          >
            {item.label}
            <span
              aria-hidden
              className={cn(
                "absolute inset-x-0 -bottom-px h-0.5 bg-brand transition-opacity",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </Link>
        );
      })}
    </>
  );
}

/** Static fallback used while the client pathname is unavailable. */
export function NavLinksFallback({ sectionsOnly = false }: { sectionsOnly?: boolean }) {
  return (
    <>
      {itemsFor(sectionsOnly).map((item) => (
        <Link key={item.href} href={item.href} className="shrink-0 whitespace-nowrap py-3 text-[0.9375rem] font-medium text-slate">
          {item.label}
        </Link>
      ))}
    </>
  );
}
