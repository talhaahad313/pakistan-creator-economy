import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { NAV_ITEMS, SITE_NAME, SITE_TAGLINE, STATIC_PAGES } from "@/lib/constants";
import { CACHE_TAGS, getSiteSettings } from "@/lib/data/public";
import { isHttpUrl } from "@/lib/utils";
import { Logo } from "./Logo";

export async function Footer() {
  "use cache";
  cacheLife("hours");
  cacheTag(CACHE_TAGS.settings);

  const settings = await getSiteSettings();
  const social = [
    { label: "Instagram", url: settings.instagram_url },
    { label: "YouTube", url: settings.youtube_url },
    { label: "LinkedIn", url: settings.linkedin_url },
    { label: "X", url: settings.x_url },
    { label: "TikTok", url: settings.tiktok_url },
  ].filter((s) => isHttpUrl(s.url));

  return (
    <footer className="mt-auto border-t-2 border-ink bg-paper">
      <div className="site-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-slate">{SITE_TAGLINE}</p>
        </div>

        <nav aria-label="Sections" className="lg:col-span-2">
          <p className="kicker text-slate">Read</p>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="About this site" className="lg:col-span-3">
          <p className="kicker text-slate">About</p>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            {STATIC_PAGES.map((page) => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`} className="hover:text-brand">
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="kicker text-slate">Follow</p>
          {social.length > 0 ? (
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.url!} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[0.9375rem] text-slate">
              <Link href="/newsletter" className="hover:text-brand">
                Join the newsletter
              </Link>
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-rule">
        <div className="site-container flex flex-col gap-1 py-5 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Free to read.
          </p>
          <p>Original summaries and analysis, with links to every source.</p>
        </div>
      </div>
    </footer>
  );
}
