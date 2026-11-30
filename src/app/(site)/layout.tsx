import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { DemoBanner } from "@/components/site/Misc";
import { isDemoMode } from "@/lib/data/public";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      {isDemoMode && <DemoBanner />}
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
