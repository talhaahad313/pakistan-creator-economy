"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** The three launch destinations. Do not add tabs for future products. */
export function NavLinks({ activeSection }: { activeSection?: string }) {
  const pathname = usePathname();
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`) ||
          activeSection === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-3 text-[0.9375rem] font-medium transition-colors hover:text-ink",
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
export function NavLinksFallback() {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <Link key={item.href} href={item.href} className="py-3 text-[0.9375rem] font-medium text-slate">
          {item.label}
        </Link>
      ))}
    </>
  );
}
