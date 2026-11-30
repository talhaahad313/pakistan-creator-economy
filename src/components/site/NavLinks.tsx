"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Home also covers the platform pages (/for/youtube and so on). */
function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/" || pathname.startsWith("/for/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

const STYLES = {
  // Desktop: links inside the white pill in the header.
  pill: {
    base: "rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
    on: "bg-ink text-white",
    off: "text-ink hover:bg-canvas",
  },
  // Phones: the dark tab bar fixed to the bottom of the screen.
  tab: {
    base: "flex-1 rounded-full px-1 py-2.5 text-center text-[0.75rem] font-semibold whitespace-nowrap transition-colors",
    on: "bg-lime text-ink",
    off: "text-white",
  },
} as const;

function Links({ variant, pathname }: { variant: keyof typeof STYLES; pathname: string | null }) {
  const style = STYLES[variant];
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(style.base, active ? style.on : style.off)}
          >
            {variant === "tab" ? item.short : item.label}
          </Link>
        );
      })}
    </>
  );
}

/** Home, then one link per section. Do not add tabs for future products. */
export function NavLinks({ variant }: { variant: keyof typeof STYLES }) {
  return <Links variant={variant} pathname={usePathname()} />;
}

/** Static fallback used while the client pathname is unavailable. */
export function NavLinksFallback({ variant }: { variant: keyof typeof STYLES }) {
  return <Links variant={variant} pathname={null} />;
}
