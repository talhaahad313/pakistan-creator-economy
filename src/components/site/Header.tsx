import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "./Logo";
import { NavLinks, NavLinksFallback } from "./NavLinks";

export function Header() {
  return (
    <>
      <header className="site-container">
        <div className="flex items-center justify-between gap-4 py-4 sm:py-5">
          <Logo />
          <nav aria-label="Primary" className="hidden gap-0.5 rounded-full bg-white p-1.5 lg:flex">
            <Suspense fallback={<NavLinksFallback variant="pill" />}>
              <NavLinks variant="pill" />
            </Suspense>
          </nav>
          <Link href="/newsletter" className="btn btn-primary">
            Subscribe
          </Link>
        </div>
      </header>

      {/* Phones and tablets: an app-style tab bar within thumb reach. */}
      <nav
        aria-label="Sections"
        className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-md rounded-full bg-ink p-1.5 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)] lg:hidden"
      >
        <Suspense fallback={<NavLinksFallback variant="tab" />}>
          <NavLinks variant="tab" />
        </Suspense>
      </nav>
    </>
  );
}
