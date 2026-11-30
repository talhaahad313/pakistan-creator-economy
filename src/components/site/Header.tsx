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
            <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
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
      {/* Mobile: the three destinations stay visible, no hamburger needed. */}
      <nav aria-label="Primary" className="border-t border-rule md:hidden">
        <div className="site-container flex items-center gap-7">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
