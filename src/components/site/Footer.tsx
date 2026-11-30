import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { SECTIONS, SITE_NAME, SITE_TAGLINE, STATIC_PAGES } from "@/lib/constants";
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

  const heading = "kicker text-white/50";
  const link = "text-white/85 hover:text-lime";

  return (
    <footer className="site-container mt-auto pb-6 pt-4">
      <div className="rounded-3xl bg-ink px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-white/70">{SITE_TAGLINE}</p>
          </div>

          <nav aria-label="Sections" className="lg:col-span-2">
            <p className={heading}>Read</p>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {SECTIONS.map((section) => (
                <li key={section.slug}>
                  <Link href={`/${section.slug}`} className={link}>
                    {section.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/newsletter" className={link}>
                  Newsletter
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="About this site" className="lg:col-span-3">
            <p className={heading}>About</p>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {STATIC_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} className={link}>
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className={heading}>Follow</p>
            {social.length > 0 ? (
              <ul className="mt-3 space-y-2 text-[0.9375rem]">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.url!} target="_blank" rel="noopener noreferrer" className={link}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[0.9375rem]">
                <Link href="/newsletter" className={link}>
                  Join the newsletter
                </Link>
              </p>
            )}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-1 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Free to read.
          </p>
          <p>Original summaries and analysis, with links to every source.</p>
        </div>
      </div>
    </footer>
  );
}
