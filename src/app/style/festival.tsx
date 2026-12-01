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
 * PREVIEW ONLY. Styles 7, 8 and 9 (the "Festival" looks) as working pages:
 * homepage, section pages and article pages that read the same stories as the
 * real site. 7 is the full festival identity; 8 and 9 are the toned-down
 * versions. Styling lives in mocks.css (.a7-* for 7, .fc-* for 8 and 9, .fx-*
 * shared). Delete with the rest of src/app/style once a look has been chosen.
 */

export const FESTIVAL_STYLES = ["7", "8", "9"] as const;
export type FestivalStyle = (typeof FESTIVAL_STYLES)[number];
export const isFestivalStyle = (n: string): n is FestivalStyle =>
  (FESTIVAL_STYLES as readonly string[]).includes(n);

const prefix = (v: FestivalStyle) => (v === "7" ? "a7" : "fc");
const home = (v: FestivalStyle) => `/style/${v}`;
const storyHref = (v: FestivalStyle, article: Pick<PublicArticle, "slug">) => `${home(v)}/articles/${article.slug}`;
const vars = (values: Record<string, string>) => values as CSSProperties;
const sectionFor = (article: PublicArticle) => getSection(sectionOf(article.content_type));

const SUBTITLE: Record<Section, string> = {
  news: "What just changed",
  interviews: "Who to learn from",
  "case-studies": "How they did it",
  guides: "How you do it",
};

// Style 7 keeps the identity's symbol icons and loud tiles; 8 and 9 use pictograms.
const TILE_7: Record<Section, { tone: string; icon: string; i1: string; i2: string }> = {
  news: { tone: "t-r", icon: "a7-signal", i1: "#F4ECDC", i2: "#F09A10" },
  interviews: { tone: "t-m", icon: "a7-dialogue", i1: "#141212", i2: "#F4ECDC" },
  "case-studies": { tone: "t-k", icon: "a7-stage", i1: "#F4ECDC", i2: "#F09A10" },
  guides: { tone: "t-p", icon: "a7-mix", i1: "#141212", i2: "#B00F1B" },
};
const COVER_ICON_7: Record<Section, string> = {
  news: "a7-signal",
  interviews: "a7-voice",
  "case-studies": "a7-record",
  guides: "a7-mix",
};
const COVER_TONES_7 = [
  { tone: "t-m", i1: "#141212", i2: "#F4ECDC" },
  { tone: "t-k", i1: "#F4ECDC", i2: "#B00F1B" },
  { tone: "t-r", i1: "#F4ECDC", i2: "#F09A10" },
];
const ICON_CALM: Record<Section, string> = {
  news: "fc-news",
  interviews: "fc-mic",
  "case-studies": "fc-chart",
  guides: "fc-list",
};

/** The identity's sunburst: 36 tapered rays on a 10 degree rhythm, alternating long and short. */
function burstPath() {
  let d = "";
  for (let i = 0; i < 36; i++) {
    const t = (i * 10 * Math.PI) / 180;
    const long = i % 2 === 0;
    const [r1, r2, w1, w2] = [61, long ? 100 : 87, 1.9, long ? 4.5 : 3.8];
    const points = [
      [-w1, -r1],
      [w1, -r1],
      [w2, -r2],
      [-w2, -r2],
    ].map(
      ([x, y]) =>
        `${(100 + x * Math.cos(t) - y * Math.sin(t)).toFixed(1)} ${(100 + x * Math.sin(t) + y * Math.cos(t)).toFixed(1)}`,
    );
    d += `M${points.join("L")}Z`;
  }
  return d;
}
const BURST = burstPath();

function Icon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <use href={`#${id}`} />
    </svg>
  );
}

function BurstLogo({ style }: { style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden style={style}>
      <use href="#a7-logo" />
    </svg>
  );
}

/** Shared SVG shapes, defined once per page and reused with <use>. */
function Shapes({ v }: { v: FestivalStyle }) {
  const pill = { x: 44, y: 12, width: 12, height: 76, rx: 6 };
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        {v === "7" ? (
          <>
            <symbol id="a7-burst" viewBox="0 0 200 200">
              <path fill="currentColor" d={BURST} />
            </symbol>
            <symbol id="a7-logo" viewBox="0 0 200 200">
              <path fill="currentColor" d={BURST} />
              <circle cx="100" cy="100" r="50" fill="var(--d,currentColor)" />
              <text
                x="100"
                y="116"
                textAnchor="middle"
                fontSize="44"
                fill="var(--t,#F4ECDC)"
                style={{ fontFamily: "var(--f-anton),Impact,sans-serif", letterSpacing: "1px" }}
              >
                PCE
              </text>
            </symbol>
            <symbol id="a7-signal" viewBox="0 0 100 100">
              <g fill="var(--i1)">
                <rect {...pill} />
                <rect {...pill} transform="rotate(45 50 50)" />
                <rect {...pill} transform="rotate(90 50 50)" />
                <rect {...pill} transform="rotate(135 50 50)" />
              </g>
              <circle cx="50" cy="50" r="12" fill="var(--i2)" />
            </symbol>
            <symbol id="a7-dialogue" viewBox="0 0 100 100">
              <path d="M46 18A32 32 0 0 0 46 82Z" fill="var(--i2)" />
              <path d="M54 18A32 32 0 0 1 54 82Z" fill="var(--i1)" />
            </symbol>
            <symbol id="a7-stage" viewBox="0 0 100 100">
              <circle cx="50" cy="19" r="8" fill="var(--i2)" />
              <g fill="var(--i1)">
                <rect x="38" y="31" width="24" height="15" rx="5" />
                <rect x="28" y="50" width="44" height="15" rx="5" />
                <rect x="16" y="69" width="68" height="16" rx="5" />
              </g>
            </symbol>
            <symbol id="a7-mix" viewBox="0 0 100 100">
              <g fill="var(--i1)">
                <rect {...pill} x={22} />
                <rect {...pill} />
                <rect {...pill} x={66} />
              </g>
              <g fill="var(--i2)">
                <circle cx="28" cy="64" r="11" />
                <circle cx="50" cy="32" r="11" />
                <circle cx="72" cy="72" r="11" />
              </g>
            </symbol>
            <symbol id="a7-record" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" fill="var(--i1)" />
              <circle cx="50" cy="50" r="19" fill="var(--i2)" />
            </symbol>
            <symbol id="a7-voice" viewBox="0 0 100 100">
              <g fill="var(--i1)">
                <rect x="12" y="38" width="11" height="24" rx="5.5" />
                <rect x="28" y="22" width="11" height="56" rx="5.5" />
                <rect x="61" y="22" width="11" height="56" rx="5.5" />
                <rect x="77" y="38" width="11" height="24" rx="5.5" />
              </g>
              <rect x="44.5" y="12" width="11" height="76" rx="5.5" fill="var(--i2)" />
            </symbol>
          </>
        ) : (
          <>
            <symbol id="fc-news" viewBox="0 0 100 100">
              <rect x="12" y="20" width="76" height="60" rx="9" fill="var(--i1)" />
              <rect x="22" y="30" width="24" height="21" rx="4" fill="var(--i2)" />
              <g fill="var(--i3)">
                <rect x="54" y="31" width="24" height="7" rx="3.5" />
                <rect x="54" y="44" width="24" height="7" rx="3.5" />
                <rect x="22" y="58" width="56" height="6" rx="3" />
                <rect x="22" y="68" width="38" height="6" rx="3" />
              </g>
            </symbol>
            <symbol id="fc-mic" viewBox="0 0 100 100">
              <rect x="36" y="8" width="28" height="48" rx="14" fill="var(--i1)" />
              <g fill="var(--i2)">
                <rect x="44" y="22" width="12" height="5" rx="2.5" />
                <rect x="44" y="32" width="12" height="5" rx="2.5" />
              </g>
              <g fill="none" stroke="var(--i1)" strokeWidth="8" strokeLinecap="round">
                <path d="M24 44a26 26 0 0 0 52 0" />
                <path d="M50 70v16M34 88h32" />
              </g>
            </symbol>
            <symbol id="fc-chart" viewBox="0 0 100 100">
              <g fill="var(--i1)">
                <rect x="14" y="56" width="18" height="32" rx="5" />
                <rect x="41" y="38" width="18" height="50" rx="5" />
              </g>
              <rect x="68" y="14" width="18" height="74" rx="5" fill="var(--i2)" />
            </symbol>
            <symbol id="fc-list" viewBox="0 0 100 100">
              <g fill="var(--i2)">
                <circle cx="22" cy="24" r="9" />
                <circle cx="22" cy="50" r="9" />
                <circle cx="22" cy="76" r="9" />
              </g>
              <g fill="var(--i1)">
                <rect x="40" y="19" width="48" height="10" rx="5" />
                <rect x="40" y="45" width="48" height="10" rx="5" />
                <rect x="40" y="71" width="34" height="10" rx="5" />
              </g>
            </symbol>
          </>
        )}
      </defs>
    </svg>
  );
}

/** Header, newsletter band and footer around every page of styles 7 to 9. */
export function FestivalShell({ v, children }: { v: FestivalStyle; children: ReactNode }) {
  const p = prefix(v);
  const lab = `${p}-lab`;
  return (
    <div className={v === "7" ? "mock a7" : `mock fc fc-${v}`}>
      <Shapes v={v} />
      {isDemoMode && (
        <p className={`fx-note ${lab}`}>Preview mode &bull; This site has not launched yet &bull; Stories are still being reviewed</p>
      )}
      {v === "7" && (
        <div className="a7-top a7-lab">
          <span>Pakistan &bull; Free to read</span>
          <span>News &bull; Interviews &bull; Case studies &bull; Guides</span>
        </div>
      )}
      <div className={`${p}-nav`}>
        <Link href={home(v)} className={`${p}-logo`} aria-label="Pakistan Creator Economy, home">
          {v === "7" ? <BurstLogo /> : <i>PCE</i>}
          <b>
            Pakistan
            <br />
            Creator <span>Economy</span>
          </b>
        </Link>
        <nav aria-label="Sections" className={`${p}-links ${lab}`}>
          {SECTIONS.map((section) => (
            <Link key={section.slug} href={`${home(v)}/${section.slug}`}>
              {section.label}
            </Link>
          ))}
        </nav>
        <Link href="/newsletter" className={`${p}-btn ${lab}`}>
          Subscribe
        </Link>
      </div>

      <main>{children}</main>

      <div className={`${p}-brief`}>
        {v === "7" ? <BurstLogo style={vars({ color: "#F4ECDC", "--d": "#B00F1B" })} /> : <i aria-hidden>PCE</i>}
        <div>
          <h2>
            All four. <span>One email.</span>
          </h2>
          <span className={lab}>The Creator Brief &bull; Every weekday &bull; Free</span>
        </div>
        {/* Sign-up happens on the real newsletter page. */}
        <form action="/newsletter">
          <input type="email" placeholder="Your email address" aria-label="Email" />
          <button className={lab}>Subscribe</button>
        </form>
      </div>
      {v === "7" ? (
        <div className="a7-foot">
          <span className="a7-lab">Pakistan Creator Economy &bull; Original summaries &bull; Every source linked</span>
          <i aria-hidden>
            <b />
            <b />
            <b />
            <b />
          </i>
        </div>
      ) : (
        <div className="fc-foot fc-lab">Pakistan Creator Economy &bull; Original summaries &bull; Every source linked</div>
      )}
    </div>
  );
}

function Demo() {
  return <span className="fx-demo">Demo</span>;
}

function Cover({ v, article, index, className }: { v: FestivalStyle; article: PublicArticle; index: number; className: string }) {
  const section = sectionFor(article).slug;
  const tone = COVER_TONES_7[index % COVER_TONES_7.length];
  return (
    <div
      className={v === "7" ? `${className} ${tone.tone}` : className}
      style={v === "7" ? vars({ "--i1": tone.i1, "--i2": tone.i2 }) : undefined}
    >
      {article.featured_image ? (
        <Image
          src={article.featured_image}
          alt={article.featured_image_alt || article.title}
          fill
          sizes="(min-width: 860px) 33vw, 100vw"
          unoptimized
          className="object-cover"
        />
      ) : (
        <Icon id={v === "7" ? COVER_ICON_7[section] : ICON_CALM[section]} />
      )}
    </div>
  );
}

function StoryCard({ v, article, index }: { v: FestivalStyle; article: PublicArticle; index: number }) {
  const p = prefix(v);
  const section = sectionFor(article);
  return (
    <Link href={storyHref(v, article)} className={`${p}-card`}>
      <Cover v={v} article={article} index={index} className="cv" />
      <span className={`${p}-lab`}>
        {section.label}
        {article.category && <> &bull; {article.category.name}</>}
        {article.is_demo && <Demo />}
      </span>
      <b>{article.title}</b>
      {article.excerpt && <p>{article.excerpt}</p>}
    </Link>
  );
}

function CardGrid({ v, articles }: { v: FestivalStyle; articles: PublicArticle[] }) {
  return (
    <div className={`${prefix(v)}-cards`}>
      {articles.map((article, i) => (
        <StoryCard key={article.id} v={v} article={article} index={i} />
      ))}
    </div>
  );
}

export async function FestivalHome({ v }: { v: FestivalStyle }) {
  const { lead, brief, caseStudy, interview, guide, more } = await getHomepageData();
  const p = prefix(v);
  const lab = `${p}-lab`;
  const fresh = [interview, caseStudy, guide, ...brief, ...more]
    .filter((article): article is PublicArticle => article !== null)
    .slice(0, 9);
  const leadLabel = lead && (
    <>
      {sectionFor(lead).label} &bull; Top story
    </>
  );
  const leadMeta = lead && (
    <small className={lab}>
      {formatShortDate(lead.published_at)} &bull; {geographyLabel(lead.geography)}
      {lead.is_demo && <Demo />}
    </small>
  );

  return (
    <>
      <div className={`${p}-hero`}>
        <div className={`${p}-claim`}>
          <p className={lab}>Pakistan &bull; The creator economy</p>
          <h1>
            Know the business of <span>content</span>
          </h1>
          <p>
            News, interviews, case studies and guides for the people who make content in Pakistan. Short. Sourced.
            Free.
          </p>
          <div className={`${p}-cta`}>
            <Link href={`${home(v)}/news`} className={lab}>
              Start reading
            </Link>
            <Link href="/newsletter" className={lab}>
              Get the daily brief
            </Link>
          </div>
        </div>
        {lead &&
          (v === "7" ? (
            <Link href={storyHref(v, lead)} className="a7-lead">
              <svg className="ghost" viewBox="0 0 200 200" aria-hidden>
                <use href="#a7-burst" />
              </svg>
              <div className="a7-leadtop">
                <BurstLogo style={vars({ "--d": "#F4ECDC", "--t": "#B00F1B" })} />
                <span className="a7-lab">{leadLabel}</span>
              </div>
              <h2>{lead.title}</h2>
              {leadMeta}
            </Link>
          ) : (
            <Link href={storyHref(v, lead)} className="fc-lead">
              <span className="disc" aria-hidden />
              <span className="fc-lab">{leadLabel}</span>
              <h2>{lead.title}</h2>
              {leadMeta}
            </Link>
          ))}
      </div>

      <div className={`${p}-tiles`}>
        {SECTIONS.map((section) => {
          const tile = TILE_7[section.slug];
          return (
            <Link
              key={section.slug}
              href={`${home(v)}/${section.slug}`}
              className={v === "7" ? `a7-tile ${tile.tone}` : "fc-tile"}
              style={v === "7" ? vars({ "--i1": tile.i1, "--i2": tile.i2 }) : undefined}
            >
              <Icon id={v === "7" ? tile.icon : ICON_CALM[section.slug]} />
              <b>{section.label}</b>
              <span className={lab}>{SUBTITLE[section.slug]}</span>
            </Link>
          );
        })}
      </div>

      {fresh.length > 0 && (
        <div className={`${p}-sec`}>
          <div className={`${p}-h`}>
            <h2>Fresh this week</h2>
            <Link href={`${home(v)}/news`} className={lab}>
              See all news &rarr;
            </Link>
          </div>
          <CardGrid v={v} articles={fresh} />
        </div>
      )}
    </>
  );
}

export async function FestivalSection({ v, section }: { v: FestivalStyle; section: Section }) {
  const info = getSection(section);
  const { items } = await listArticles({ section, pageSize: 30 });
  const p = prefix(v);
  return (
    <div className={`${p}-sec`}>
      <p className={`fx-kick ${p}-lab`}>
        <Link href={home(v)}>Home</Link> &bull; {SUBTITLE[section]}
      </p>
      <h1 className="fx-title">{info.title}</h1>
      <p className="fx-desc">{info.description}</p>
      {items.length > 0 ? (
        <CardGrid v={v} articles={items} />
      ) : (
        <p className="fx-empty">Nothing published here yet. New stories will appear as soon as they are published.</p>
      )}
    </div>
  );
}

export async function FestivalArticle({ v, article }: { v: FestivalStyle; article: PublicArticle }) {
  const p = prefix(v);
  const lab = `${p}-lab`;
  const section = sectionFor(article);
  const related = await getRelatedArticles(article);
  const sourceHost = displayHost(article.source_url);

  return (
    <>
      <article className="fx-art">
        <p className={`fx-kick ${lab}`}>
          <Link href={`${home(v)}/${section.slug}`}>{section.label}</Link>
          {article.category && <> &bull; {article.category.name}</>}
          {article.is_demo && <Demo />}
        </p>
        <h1 className="fx-title">{article.title}</h1>
        {article.excerpt && <p className="fx-dek">{article.excerpt}</p>}
        <p className={`fx-meta ${lab}`}>
          {formatDate(article.published_at)} &bull; {geographyLabel(article.geography)}
          {article.creator_type && <> &bull; {creatorTypeLabel(article.creator_type)}</>} &bull;{" "}
          {readingMinutes(article.content)} min read
        </p>

        <Cover v={v} article={article} index={1} className="fx-cover" />

        {article.key_takeaways.length > 0 && (
          <aside className="fx-take">
            <h2 className={lab}>Key takeaways</h2>
            <ol>
              {article.key_takeaways.map((point, i) => (
                <li key={i}>
                  <i aria-hidden>{i + 1}</i>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </aside>
        )}

        {article.content && (
          <div className="fx-prose">
            <Markdown>{article.content}</Markdown>
          </div>
        )}

        {article.why_it_matters && (
          <aside className="fx-why">
            <h2 className={lab}>Why it matters for Pakistani creators</h2>
            <p>{article.why_it_matters}</p>
          </aside>
        )}

        {(article.source_name || article.source_url) && (
          <p className="fx-src">
            <span className={lab}>Source</span>{" "}
            {isHttpUrl(article.source_url) ? (
              <a href={article.source_url!} target="_blank" rel="noopener noreferrer">
                {article.source_name || sourceHost} &#8599;
              </a>
            ) : (
              <strong>{article.source_name}</strong>
            )}
            <br />
            This is an original summary and analysis. Read the source for the full reporting.
          </p>
        )}
      </article>

      {related.length > 0 && (
        <div className={`${p}-sec`}>
          <div className={`${p}-h`}>
            <h2>More {section.label.toLowerCase()}</h2>
            <Link href={`${home(v)}/${section.slug}`} className={lab}>
              {section.allLabel} &rarr;
            </Link>
          </div>
          <CardGrid v={v} articles={related} />
        </div>
      )}
    </>
  );
}
