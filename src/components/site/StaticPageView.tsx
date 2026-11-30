import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteSettings, getStaticPage } from "@/lib/data/public";
import type { StaticPageSlug } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Markdown } from "./Markdown";

const DESCRIPTIONS: Record<StaticPageSlug, string> = {
  about: "What Pakistan Creator Economy is, who it is for and how it works.",
  contact: "How to reach the Pakistan Creator Economy team with tips, corrections and partnership enquiries.",
  "editorial-policy": "How we source, attribute, write and correct what we publish, and how we use AI.",
  privacy: "What personal information we collect, how we use it and how to unsubscribe.",
};

export async function staticPageMetadata(slug: StaticPageSlug): Promise<Metadata> {
  const page = await getStaticPage(slug);
  return {
    title: page?.title ?? "Page",
    description: DESCRIPTIONS[slug],
    alternates: { canonical: `/${slug}` },
  };
}

/** About, Contact, Editorial Policy and Privacy. Copy is editable in Settings. */
export async function StaticPageView({ slug }: { slug: StaticPageSlug }) {
  const page = await getStaticPage(slug);
  if (!page) notFound();
  const settings = slug === "contact" ? await getSiteSettings() : null;

  return (
    <div className="site-container pb-20 pt-10 sm:pt-14">
      <article className="mx-auto max-w-[42.5rem]">
        <h1 className="font-serif text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
          {page.title}
        </h1>
        <div className="mt-8 border-t-2 border-ink pt-8">
          <Markdown>{page.content}</Markdown>
          {slug === "contact" && (
            <div className="mt-10 border-l-[3px] border-brand pl-5">
              <p className="kicker text-brand">Email</p>
              {settings?.contact_email ? (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="mt-1 block font-serif text-2xl font-semibold hover:text-brand"
                >
                  {settings.contact_email}
                </a>
              ) : (
                <p className="mt-1 text-[0.9375rem] text-slate">
                  Our contact address will be published here shortly.
                </p>
              )}
            </div>
          )}
        </div>
        {page.updated_at && (
          <p className="mt-10 border-t border-rule pt-4 text-xs text-slate">
            Last updated {formatDate(page.updated_at)}
          </p>
        )}
      </article>
    </div>
  );
}
