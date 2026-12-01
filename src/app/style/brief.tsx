import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Markdown } from "@/components/site/Markdown";
import {
  SECTIONS,
  creatorTypeLabel,
  geographyLabel,
  getSection,
  sectionOf,
  type Section,
} from "@/lib/constants";
import { getHomepageData, getRelatedArticles, isDemoMode, listArticles } from "@/lib/data/public";
import type { PublicArticle } from "@/lib/types";
import { displayHost, formatDate, formatShortDate, isHttpUrl, readingMinutes } from "@/lib/utils";

/**
 * PREVIEW ONLY. Style 10, "Smart brief": an original design in the spirit of
 * Axios. A single quiet column of short story cards, each one stating the
 * news, why it matters and the key points before a link to the full story.
 * Working pages (home, sections, articles) reading the site's stories.
 * Styling: .ax-* in mocks.css. Delete with the rest of src/app/style once a
 * look has been chosen.
 */

export const BRIEF_STYLE = "10";
const HOME = `/style/${BRIEF_STYLE}`;
const storyHref = (article: Pick<PublicArticle, "slug">) => `${HOME}/articles/${article.slug}`;
const sectionFor = (article: PublicArticle) => getSection(sectionOf(article.content_type));

// One colour per section, used for the rule above a story and its label.
const COLOR: Record<Section, string> = {
  news: "#1f56e0",
  interviews: "#6a35d9",
  "case-studies": "#0a7f56",
  guides: "#c2500f",
};
const tint = (section: Section) => ({ "--c": COLOR[section] }) as CSSProperties;

const HINT: Record<Section, string> = {
  news: "What changed",
  interviews: "Who to learn from",
  "case-studies": "How they did it",
  guides: "How to do it",
};

function Demo() {
  return <span className="ax-demo">Demo</span>;
}

/** Header, the reading column, the side rail and the footer. */
export function BriefShell({ children }: { children: ReactNode }) {
  return (
    <div className="mock ax">
      {isDemoMode && (
        <p className="ax-note">Preview mode. This site has not launched yet. Its stories are still being reviewed.</p>
      )}
      <header className="ax-top">
        <div className="ax-bar">
          <Link href={HOME} className="ax-logo" aria-label="Pakistan Creator Economy, home">
            PCE <small>Pakistan Creator Economy</small>
          </Link>
          <nav aria-label="Sections" className="ax-links">
            {SECTIONS.map((section) => (
              <Link key={section.slug} href={`${HOME}/${section.slug}`}>
                {section.label}
              </Link>
            ))}
          </nav>
          <Link href="/newsletter" className="ax-sub">
            Subscribe
          </Link>
        </div>
      </header>

      <div className="ax-wrap">
        <main className="ax-feed">{children}</main>
        <aside className="ax-rail">
          <div className="ax-box">
            <h3>The Creator Brief</h3>
            <p>The creator economy in five minutes. News, interviews, case studies and guides, every weekday. Free.</p>
            {/* Sign-up happens on the real newsletter page. */}
            <form action="/newsletter">
              <input type="email" placeholder="Your email address" aria-label="Email" />
              <button>Subscribe</button>
            </form>
          </div>
          <nav aria-label="Browse" className="ax-secs">
            {SECTIONS.map((section) => (
              <Link key={section.slug} href={`${HOME}/${section.slug}`} style={tint(section.slug)}>
                {section.label}
                <span>{HINT[section.slug]}</span>
              </Link>
            ))}
          </nav>
        </aside>
      </div>
      <footer className="ax-foot">Pakistan Creator Economy. Original summaries and analysis, with every source linked.</footer>
    </div>
  );
}

/** One story, told briefly: what happened, why it matters, the key points. */
function Story({ article, full = true }: { article: PublicArticle; full?: boolean }) {
  const section = sectionFor(article);
  return (
    <article className="ax-story" style={tint(section.slug)}>
      <p className="ax-kick">
        <Link href={`${HOME}/${section.slug}`}>{section.label}</Link>
        {article.category && <span>{article.category.name}</span>}
        {article.is_demo && <Demo />}
      </p>
      <h2>
        <Link href={storyHref(article)}>{article.title}</Link>
      </h2>
      <p className="ax-meta">
        {formatShortDate(article.published_at)} &middot; {geographyLabel(article.geography)}
      </p>
      {article.featured_image && (
        <Link href={storyHref(article)} className="ax-img" tabIndex={-1} aria-hidden>
          <Image
            src={article.featured_image}
            alt=""
            fill
            sizes="(min-width: 900px) 700px, 100vw"
            unoptimized
            className="object-cover"
          />
        </Link>
      )}
      {article.excerpt && <p className="ax-lede">{article.excerpt}</p>}
      {article.why_it_matters && (
        <p className="ax-point">
          <b>Why it matters:</b> {article.why_it_matters}
        </p>
      )}
      {full && article.key_takeaways.length > 0 && (
        <>
          <p className="ax-point">
            <b>Key points:</b>
          </p>
          <ul className="ax-list">
            {article.key_takeaways.slice(0, 3).map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </>
      )}
      <Link href={storyHref(article)} className="ax-more">
        Read the full story &rarr;
      </Link>
    </article>
  );
}

export async function BriefHome() {
  const { lead, brief, caseStudy, interview, guide, more } = await getHomepageData();
  const rest = [...brief, interview, caseStudy, guide, ...more].filter(
    (article): article is PublicArticle => article !== null,
  );
  return (
    <>
      <div className="ax-intro">
        <h1>The creator economy, in brief.</h1>
        <p>What happened, why it matters and what to do about it, for people who make content in Pakistan.</p>
      </div>
      {lead ? (
        <>
          <Story article={lead} />
          {rest.map((article, i) => (
            <Story key={article.id} article={article} full={i < 3} />
          ))}
        </>
      ) : (
        <p className="ax-empty">The first stories are on their way.</p>
      )}
    </>
  );
}

export async function BriefSection({ section }: { section: Section }) {
  const info = getSection(section);
  const { items } = await listArticles({ section, pageSize: 30 });
  return (
    <>
      <div className="ax-intro" style={tint(section)}>
        <p className="ax-kick">
          <Link href={HOME}>Home</Link>
          <span>{HINT[section]}</span>
        </p>
        <h1>{info.title}</h1>
        <p>{info.description}</p>
      </div>
      {items.length > 0 ? (
        items.map((article) => <Story key={article.id} article={article} full={false} />)
      ) : (
        <p className="ax-empty">Nothing published here yet. New stories will appear as soon as they are published.</p>
      )}
    </>
  );
}

export async function BriefArticle({ article }: { article: PublicArticle }) {
  const section = sectionFor(article);
  const related = await getRelatedArticles(article);
  const sourceHost = displayHost(article.source_url);
  return (
    <>
      <article className="ax-art" style={tint(section.slug)}>
        <p className="ax-kick">
          <Link href={`${HOME}/${section.slug}`}>{section.label}</Link>
          {article.category && <span>{article.category.name}</span>}
          {article.is_demo && <Demo />}
        </p>
        <h1>{article.title}</h1>
        <p className="ax-meta">
          {formatDate(article.published_at)} &middot; {geographyLabel(article.geography)}
          {article.creator_type && <> &middot; {creatorTypeLabel(article.creator_type)}</>} &middot;{" "}
          {readingMinutes(article.content)} min read
        </p>
        {article.featured_image && (
          <div className="ax-img">
            <Image
              src={article.featured_image}
              alt={article.featured_image_alt || article.title}
              fill
              sizes="(min-width: 900px) 700px, 100vw"
              unoptimized
              priority
              className="object-cover"
            />
          </div>
        )}
        {article.excerpt && <p className="ax-lede">{article.excerpt}</p>}
        {article.why_it_matters && (
          <p className="ax-point ax-why">
            <b>Why it matters:</b> {article.why_it_matters}
          </p>
        )}
        {article.key_takeaways.length > 0 && (
          <>
            <p className="ax-point">
              <b>Key points:</b>
            </p>
            <ul className="ax-list">
              {article.key_takeaways.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </>
        )}
        {article.content && (
          <div className="ax-prose">
            <p className="ax-point">
              <b>The full story:</b>
            </p>
            <Markdown>{article.content}</Markdown>
          </div>
        )}
        {(article.source_name || article.source_url) && (
          <p className="ax-src">
            <b>Source:</b>{" "}
            {isHttpUrl(article.source_url) ? (
              <a href={article.source_url!} target="_blank" rel="noopener noreferrer">
                {article.source_name || sourceHost} &#8599;
              </a>
            ) : (
              article.source_name
            )}
            . This is an original summary and analysis. Read the source for the full reporting.
          </p>
        )}
      </article>
      {related.length > 0 && (
        <>
          <p className="ax-next">More {section.label.toLowerCase()}</p>
          {related.map((item) => (
            <Story key={item.id} article={item} full={false} />
          ))}
        </>
      )}
    </>
  );
}
