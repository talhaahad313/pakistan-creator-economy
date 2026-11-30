import type { Metadata } from "next";
import Link from "next/link";
import { EditionBlocks } from "@/components/site/EditionView";
import { SubscribeForm } from "@/components/site/SubscribeForm";
import { NEWSLETTER_TYPES, newsletterTypeLabel } from "@/lib/constants";
import { getLatestSentEdition, listSentEditions } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Newsletter: The Creator Brief and The Creator Economy Weekly",
  description:
    "Free newsletters for Pakistani creators. The Creator Brief on weekdays and The Creator Economy Weekly once a week: news, one interview, one lesson and a Pakistan update.",
  alternates: { canonical: "/newsletter" },
};

const WEEKLY_CONTENTS = [
  "Five important creator economy developments",
  "One interview worth watching",
  "One practical creator lesson",
  "One useful tool or resource",
  "A Pakistan creator economy update",
  "One development to watch",
];

const BRIEF_CONTENTS = [
  "Three to five developments each weekday",
  "A short explanation of each",
  "Why it matters for creators here",
  "A link to the original source",
];

export default async function NewsletterPage() {
  const [preview, archive] = await Promise.all([getLatestSentEdition(), listSentEditions(8)]);

  return (
    <>
      <section>
        <div className="site-container grid gap-3.5 pb-3.5 pt-4 sm:pt-6 lg:grid-cols-12">
          <div className="rounded-3xl bg-forest p-7 text-mint sm:p-10 lg:col-span-7">
            <p className="tile-label text-lime">Free newsletter</p>
            <h1 className="mt-3 font-display text-[2.5rem] font-extrabold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
              Understand the creator economy in a few minutes a day.
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-mint/80 sm:text-lg">
              What changed, why it matters and what Pakistani creators can do about it. Written by editors,
              sourced and linked, and free to read.
            </p>
          </div>
          <div className="flex flex-col justify-end rounded-3xl bg-white p-7 sm:p-8 lg:col-span-5">
            <p className="tile-label text-brand">All four, in one email</p>
            <h2 className="display mt-3 text-[1.625rem]">Subscribe with your email</h2>
            <SubscribeForm source="newsletter-page" className="mt-5" />
          </div>
        </div>
      </section>

      <section aria-labelledby="formats-title" className="site-container pb-14 sm:pb-16">
        <h2 id="formats-title" className="sr-only">
          What you receive
        </h2>
        <div className="grid gap-3.5 md:grid-cols-2">
          {NEWSLETTER_TYPES.map((n) => {
            const list = n.value === "weekly" ? WEEKLY_CONTENTS : BRIEF_CONTENTS;
            return (
              <div key={n.value} className="rounded-3xl bg-white p-7 sm:p-8">
                <p className="tile-label text-brand">{n.cadence}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.035em] sm:text-[1.75rem]">
                  {n.label}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{n.description}</p>
                <ul className="mt-5">
                  {list.map((item, i) => (
                    <li
                      key={item}
                      className="grid grid-cols-[1.5rem_1fr] gap-3 border-t border-mist py-2.5 text-[0.9375rem] font-medium"
                    >
                      <span
                        aria-hidden
                        className="grid h-6 w-6 place-items-center rounded-full bg-lime text-xs font-extrabold"
                      >
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {preview && preview.content.length > 0 && (
        <section aria-labelledby="preview-title">
          <div className="site-container pb-14 sm:pb-16">
            <div className="mx-auto max-w-[44rem]">
              <p className="kicker text-slate">A previous edition</p>
              <h2
                id="preview-title"
                className="mt-2 font-display text-[1.75rem] font-extrabold tracking-[-0.035em] sm:text-[2rem]"
              >
                See what arrives in your inbox
              </h2>

              <div className="mt-6 overflow-hidden rounded-3xl bg-white">
                <div className="border-b border-mist px-6 py-5 sm:px-8">
                  <p className="text-xs text-slate">
                    {newsletterTypeLabel(preview.newsletter_type)}
                    {preview.sent_at && <> · {formatDate(preview.sent_at)}</>}
                    {preview.is_demo && <> · Demonstration edition</>}
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold leading-snug sm:text-2xl">
                    {preview.subject || preview.title}
                  </p>
                </div>
                <div className="px-5 py-6 sm:px-8 sm:py-8">
                  {preview.introduction && (
                    <p className="mb-6 text-[1.0625rem] leading-relaxed">{preview.introduction}</p>
                  )}
                  <EditionBlocks edition={preview} limit={4} />
                </div>
                <div className="border-t border-mist px-6 py-4 text-[0.8125rem] sm:px-8">
                  <Link
                    href={`/newsletter/${preview.slug}`}
                    className="font-semibold underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
                  >
                    Read the full edition <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {archive.length > 1 && (
        <section aria-labelledby="archive-title" className="site-container pb-14 sm:pb-16">
          <div className="mx-auto max-w-[44rem]">
            <h2 id="archive-title" className="font-display text-[1.75rem] font-extrabold tracking-[-0.035em]">
              Recent editions
            </h2>
            <ul className="mt-5 rounded-3xl bg-white px-6 sm:px-8">
              {archive.map((edition) => (
                <li key={edition.id} className="border-b border-mist last:border-b-0">
                  <Link href={`/newsletter/${edition.slug}`} className="group flex items-baseline justify-between gap-6 py-4">
                    <span className="font-display text-lg font-extrabold leading-snug">
                      <span className="headline-link">{edition.subject || edition.title}</span>
                    </span>
                    <span className="shrink-0 text-xs text-slate">{formatDate(edition.sent_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="site-container pb-16">
        <div className="mx-auto max-w-[44rem] rounded-3xl bg-white p-7 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.035em]">Ready to subscribe?</h2>
          <p className="mt-1.5 text-[0.9375rem] text-slate">Free, and you can leave whenever you like.</p>
          <SubscribeForm source="newsletter-page-footer" className="mt-4" />
        </div>
      </section>
    </>
  );
}
