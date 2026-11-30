import Link from "next/link";
import { ArticleCard, ArticleRow, FeatureCard } from "@/components/site/ArticleCard";
import { EditionBlocks } from "@/components/site/EditionView";
import { EmptyState, JsonLd } from "@/components/site/Misc";
import { NewsletterBand } from "@/components/site/NewsletterBand";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SubscribeForm } from "@/components/site/SubscribeForm";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { getHomepageData } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";
import { formatDate } from "@/lib/utils";

export default async function HomePage() {
  const { featured, latest, brief, interviews, caseStudies, guides } = await getHomepageData();
  const isEmpty = !featured && latest.length === 0;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          description: SITE_DESCRIPTION,
          url: siteUrl,
          publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
        }}
      />

      {/* 1. Introduction + featured editorial story */}
      <section className="site-container pb-12 pt-8 sm:pb-16 sm:pt-10">
        <p className="mb-6 max-w-3xl font-serif text-xl leading-snug text-ink sm:mb-8 sm:text-2xl">
          {SITE_TAGLINE}{" "}
          <span className="text-slate">
            News, interview breakdowns and playbooks from Pakistan and the world.
          </span>
        </p>
        {featured ? (
          <div className="border-t-2 border-ink pt-6 sm:pt-8">
            <FeatureCard article={featured} />
          </div>
        ) : (
          isEmpty && (
            <EmptyState
              title="The first stories are on their way"
              body="We are preparing our opening coverage. Subscribe to the newsletter and we will tell you when it is live."
              actionHref="/newsletter"
              actionLabel="Get the newsletter"
            />
          )
        )}
      </section>

      {/* 2. Latest creator economy developments */}
      {latest.length > 0 && (
        <section aria-label="Latest" className="site-container pb-14 sm:pb-20">
          <SectionHeading
            title="Latest"
            description="Creator economy developments, and why each one matters."
            href="/latest"
            linkLabel="All news"
          />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* 3. The Creator Brief: short news digest */}
      {brief && brief.content.length > 0 && (
        <section aria-labelledby="brief-title" className="border-y border-rule bg-mist">
          <div className="site-container grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="kicker text-brand">Weekday newsletter</p>
              <h2
                id="brief-title"
                className="mt-2 font-serif text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.75rem]"
              >
                The Creator Brief
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">
                The developments worth knowing, in a few minutes.
                {brief.sent_at && <> Latest edition: {formatDate(brief.sent_at)}.</>}
              </p>
              <div className="mt-6">
                <SubscribeForm source="homepage-brief" />
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t-2 border-ink bg-white p-5 sm:p-8">
                <EditionBlocks edition={brief} limit={5} />
                <p className="mt-6 border-t border-rule pt-4 text-[0.8125rem]">
                  <Link
                    href={`/newsletter/${brief.slug}`}
                    className="font-semibold underline decoration-brand decoration-[1.5px] underline-offset-4 hover:text-brand"
                  >
                    Read the full edition <span aria-hidden>→</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Interview breakdowns */}
      {interviews.length > 0 && (
        <section aria-label="Interview breakdowns" className="site-container py-14 sm:py-20">
          <SectionHeading
            title="Interview breakdowns"
            description="Long conversations with creators and operators, reduced to what you can use."
            href="/learn?format=interview_breakdown"
            linkLabel="All breakdowns"
          />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {interviews.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* 5. Case studies and practical guides */}
      {(caseStudies.length > 0 || guides.length > 0) && (
        <section aria-label="Case studies and playbooks" className="site-container pb-16 sm:pb-24">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
            {caseStudies.length > 0 && (
              <div>
                <SectionHeading title="Case studies" href="/learn?format=case_study" linkLabel="More" />
                <div className="mt-6">
                  {caseStudies.map((article) => (
                    <ArticleRow key={article.id} article={article} />
                  ))}
                </div>
              </div>
            )}
            {guides.length > 0 && (
              <div>
                <SectionHeading title="Playbooks & explainers" href="/learn" linkLabel="More" />
                <div className="mt-6">
                  {guides.map((article) => (
                    <ArticleRow key={article.id} article={article} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. Newsletter subscription */}
      <NewsletterBand source="homepage" />
    </>
  );
}
