import { ArticleCard, FeatureCard } from "@/components/site/ArticleCard";
import { EmptyState, JsonLd } from "@/components/site/Misc";
import { NewsletterBand } from "@/components/site/NewsletterBand";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { getHomepageData } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";

/**
 * The homepage is deliberately plain: one lead story, then the same row of
 * three stories for each section in the navigation, then the newsletter.
 */
export default async function HomePage() {
  const { featured, sections } = await getHomepageData();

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

      <section className="site-container pb-14 pt-8 sm:pb-20 sm:pt-10">
        <h1 className="mb-6 max-w-3xl font-serif text-xl font-normal leading-snug text-ink sm:mb-8 sm:text-2xl">
          {SITE_TAGLINE}
        </h1>
        {featured ? (
          <div className="border-t-2 border-ink pt-6 sm:pt-8">
            <FeatureCard article={featured} />
          </div>
        ) : (
          <EmptyState
            title="The first stories are on their way"
            body="We are preparing our opening coverage. Subscribe to the newsletter and we will tell you when it is live."
            actionHref="/newsletter"
            actionLabel="Get the newsletter"
          />
        )}
      </section>

      {sections.map(({ section, items }) => (
        <section key={section.slug} aria-label={section.title} className="site-container pb-14 sm:pb-20">
          <SectionHeading title={section.title} href={`/${section.slug}`} linkLabel={section.allLabel} />
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      ))}

      <NewsletterBand source="homepage" />
    </>
  );
}
