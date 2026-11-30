import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "./Logo";
import { NavLinks, NavLinksFallback } from "./NavLinks";

export function Header() {
  return (
    <header className="border-b border-rule bg-paper">
      <div className="site-container">
        <div className="flex items-center justify-between gap-4 pb-3 pt-4 sm:pb-4 sm:pt-5">
          <Logo />
          <div className="flex items-center gap-8">
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              <Suspense fallback={<NavLinksFallback />}>
                <NavLinks />
              </Suspense>
            </nav>
            <Link
              href="/newsletter"
              className="inline-flex h-9 items-center bg-brand px-4 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Subscribe
            </Link>
          </div>
        </div>
      </div>
      {/* Phones and tablets: the sections stay visible in their own row. No hamburger. */}
      <nav aria-label="Sections" className="border-t border-rule lg:hidden">
        <div className="site-container flex items-center justify-between gap-5 overflow-x-auto sm:justify-start sm:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Suspense fallback={<NavLinksFallback sectionsOnly />}>
            <NavLinks sectionsOnly />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
