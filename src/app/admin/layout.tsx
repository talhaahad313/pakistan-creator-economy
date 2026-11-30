import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | PCE Admin" },
  robots: { index: false, follow: false, nocache: true },
};

// Everything under /admin depends on the signed-in user, so it is rendered on
// request and never prerendered. This opts the area out of the framework's
// instant-navigation checks, which are aimed at public, cacheable pages.
export const instant = false;

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="flex min-h-screen flex-1 flex-col bg-mist font-sans text-ink">{children}</div>;
}
