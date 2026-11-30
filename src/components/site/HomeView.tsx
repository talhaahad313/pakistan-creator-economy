import Link from "next/link";
import { CREATOR_TYPES, SITE_DESCRIPTION, SITE_NAME, getSection, sectionOf, type CreatorType } from "@/lib/constants";
import { getHomepageData } from "@/lib/data/public";
import { siteUrl } from "@/lib/env";
import type { PublicArticle } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArticleCard, StoryMeta, articleHref } from "./ArticleCard";
import { ArticleCover } from "./ArticleCover";
import { FilterRow } from "./Filters";
import { EmptyState, JsonLd } from "./Misc";
import { SectionHeading } from "./SectionHeading";
import { SubscribeForm } from "./SubscribeForm";

const TILE = "relative flex flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-150";
const LIFT = "hover:-translate-y-1";

/**
 * The homepage, and the same screen for one audience (/for/youtube ...).
 * It works like an app's home screen: a few tiles answer "what is new, and
 * what should I read?" at a glance, then everything else follows as cards.
 */
export async function HomeView({ creator }: { creator?: CreatorType }) {
  const { lead, brief, caseStudy, interview, guide, more } = await getHomepageData(creator);
  const audience = CREATOR_TYPES.find((c) => c.value === creator);

  // Tiles are placed so the grid stays full whatever is missing.
  const stories = [
    caseStudy && { article: caseStudy, tone: "lime" as const },
    interview && { article: interview, tone: "white" as const },
    guide && { article: guide, tone: "dark" as const },
  ].filter((t) => !!t);
  const beside = brief.length > 0 ? stories.splice(0, 1) : stories.splice(0, 2);
  const besideCount = (brief.length > 0 ? 1 : 0) + beside.length;
  const below = stories;
  const belowSpan = ["lg:col-span-12", "lg:col-span-6", "lg:col-span-4", "lg:col-span-3"][below.length];

  return (
    <>
      {!creator && (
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
      )}

      <div className="site-container pb-16">
        <div className="pb-6 pt-4 sm:pb-7 sm:pt-6">
          <h1 className="display max-w-[13em] text-[2.25rem] leading-none sm:text-6xl">
            Pakistan&rsquo;s creator economy,{" "}
            <span className="rounded-[0.18em] bg-lime box-decoration-clone px-[0.14em]">decoded.</span>
          </h1>
          <FilterRow
            label="For"
            className="mt-6"
            options={[
              { label: "Everyone", href: "/", active: !creator },
              ...CREATOR_TYPES.map((c) => ({ label: c.chip, href: `/for/${c.slug}`, active: c.value === creator })),
            ]}
          />
        </div>

        {!lead ? (
          <EmptyState
            title={audience ? `Nothing for ${audience.chip} yet` : "The first stories are on their way"}
            body={
              audience
                ? "Stories for this audience will appear here as they are published."
                : "We are preparing our opening coverage. Subscribe to the newsletter and we will tell you when it is live."
            }
            actionHref={audience ? "/" : "/newsletter"}
            actionLabel={audience ? "See everything" : "Get the newsletter"}
          />
        ) : (
          <div className="grid gap-3.5 lg:grid-cols-12">
            <LeadTile article={lead} wide={besideCount === 0} />

            {brief.length > 0 && (
              <section
                aria-labelledby="brief-title"
                className={cn(TILE, "bg-white lg:col-span-5", besideCount === 1 && "lg:row-span-2")}
              >
                <h2 id="brief-title" className="tile-label text-brand">
                  Today in 60 seconds
                </h2>
                <ol className="mt-3">
                  {brief.map((article, i) => (
                    <li key={article.id} className="border-b border-mist last:border-b-0">
                      <Link
                        href={articleHref(article)}
                        className="grid grid-cols-[1.5rem_1fr] gap-3 py-3 text-[0.9375rem] font-semibold leading-snug hover:text-brand"
                      >
                        <span
                          aria-hidden
                          className="grid h-6 w-6 place-items-center rounded-full bg-lime text-xs font-extrabold text-ink"
                        >
                          {i + 1}
                        </span>
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ol>
                <p className="mt-auto flex items-center justify-between gap-4 pt-4 text-[0.8125rem] font-semibold text-slate">
                  <span>The Creator Brief</span>
                  <Link href="/newsletter" className="text-ink hover:text-brand">
                    Get it by email <span aria-hidden>→</span>
                  </Link>
                </p>
              </section>
            )}

            {beside.map(({ article, tone }) => (
              <StoryTile
                key={article.id}
                article={article}
                tone={tone}
                className={cn("lg:col-span-5", besideCount === 1 && "lg:row-span-2")}
              />
            ))}

            {below.map(({ article, tone }) => (
              <StoryTile key={article.id} article={article} tone={tone} className={belowSpan} />
            ))}

            <section
              aria-labelledby="signup-title"
              className={cn(TILE, "border-[1.5px] border-dashed border-stone/60 bg-white", belowSpan)}
            >
              <p className="tile-label text-brand">Newsletter</p>
              <h2 id="signup-title" className="display mt-3 text-[1.625rem]">
                All four, in one email.
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">
                News, interviews, case studies and guides. The Creator Brief, every weekday. Free.
              </p>
              <SubscribeForm source="homepage-tile" className="mt-auto pt-5" />
            </section>
          </div>
        )}

        {more.length > 0 && (
          <section aria-label="More to read" className="mt-14 sm:mt-16">
            <SectionHeading title="More to read" />
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((article) => (
                <ArticleCard key={article.id} article={article} showType />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

/** The top story: a large forest-green tile. */
function LeadTile({ article, wide }: { article: PublicArticle; wide: boolean }) {
  return (
    <Link
      href={articleHref(article)}
      className={cn(
        TILE,
        LIFT,
        "min-h-[25rem] bg-forest text-mint sm:p-8 lg:row-span-2 lg:min-h-[28rem]",
        wide ? "lg:col-span-12" : "lg:col-span-7",
      )}
    >
      <p className="tile-label text-lime">{getSection(sectionOf(article.content_type)).label} · Top story</p>
      <h2 className="display relative mt-4 max-w-[13em] text-[2rem] leading-[1.02] sm:text-5xl">{article.title}</h2>
      {article.excerpt && (
        <p className="relative mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-mint/85">{article.excerpt}</p>
      )}
      {article.featured_image ? (
        <ArticleCover
          title={article.title}
          slug={article.slug}
          contentType={article.content_type}
          image={article.featured_image}
          alt={article.featured_image_alt}
          aspect="aspect-[16/9]"
          sizes="(min-width: 1024px) 56vw, 100vw"
          priority
          className="mt-6"
        />
      ) : (
        <>
          {/* Keeps the text clear of the rings in the corner. */}
          <div className="min-h-28 flex-1 sm:min-h-44" />
          <span
            aria-hidden
            className="absolute -bottom-16 -right-10 grid h-52 w-52 place-items-center rounded-full border-[28px] border-lime sm:h-72 sm:w-72 sm:border-[38px]"
          >
            <span className="h-[62%] w-[62%] rounded-full border-[12px] border-[#17a05d] sm:border-[16px]" />
          </span>
        </>
      )}
      <StoryMeta article={article} className="relative mt-auto pt-5 text-mint/80" />
    </Link>
  );
}

const TONES = {
  lime: { tile: "bg-lime text-ink", label: "text-ink", muted: "text-ink/75" },
  white: { tile: "bg-white text-ink", label: "text-brand", muted: "text-slate" },
  dark: { tile: "bg-ink text-white", label: "text-lime", muted: "text-white/70" },
} as const;

/** One story from a section, as a coloured tile. */
function StoryTile({
  article,
  tone,
  className,
}: {
  article: PublicArticle;
  tone: keyof typeof TONES;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <Link href={articleHref(article)} className={cn(TILE, LIFT, "min-h-52", t.tile, className)}>
      <p className={cn("tile-label", t.label)}>{getSection(sectionOf(article.content_type)).label}</p>
      <h2 className="display mt-3 text-[1.625rem]">{article.title}</h2>
      {article.excerpt && (
        <p className={cn("mt-2 line-clamp-2 text-[0.9375rem] leading-relaxed", t.muted)}>{article.excerpt}</p>
      )}
      <StoryMeta article={article} className={cn("mt-auto pt-5", t.muted)} />
    </Link>
  );
}
