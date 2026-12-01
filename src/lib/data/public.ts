import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  PAGE_SIZE,
  contentTypesIn,
  type ContentType,
  type CreatorType,
  type Geography,
  type NewsletterType,
  type Section,
} from "../constants";
import {
  DEFAULT_PAGES,
  DEMO_ARTICLES,
  DEMO_CATEGORIES,
  DEMO_EDITION,
  DEMO_UNLISTED,
  type DemoArticle,
} from "../demo/content";
import { REAL_ARTICLES } from "../content/stories";
import { isSupabaseConfigured } from "../env";
import { getPublicClient } from "../supabase/public";
import type { Category, Edition, PublicArticle, SiteSettings, StaticPage } from "../types";

/**
 * Public read layer. Every function is cached (`use cache`) and tagged so the
 * admin dashboard can invalidate it the moment something is published.
 * The time-based lifetime is what makes scheduled articles appear on their
 * own, without a cron job.
 *
 * When Supabase is not configured these functions serve the demonstration
 * content from src/lib/demo so the site can be reviewed locally.
 */

const EDITORIAL_CACHE = { stale: 300, revalidate: 300, expire: 86400 };

export const CACHE_TAGS = {
  articles: "articles",
  editions: "editions",
  categories: "categories",
  settings: "settings",
  pages: "pages",
} as const;

export const isDemoMode = !isSupabaseConfigured;

const CARD_FIELDS =
  "id,title,slug,excerpt,featured_image,featured_image_alt,featured_image_credit,content_type,geography,creator_type,is_featured,why_it_matters,key_takeaways,source_name,source_url,source_author,original_published_at,published_at,updated_at,is_demo,category:categories(name,slug)";

const DETAIL_FIELDS = `${CARD_FIELDS},content,tags:article_tags(tag:tags(name,slug))`;

// --- Demo adapters ---------------------------------------------------------

/** Everything shown in lists while there is no database: real stories kept in files, then the samples. */
// Since 1 December 2026 the lists show real, sourced pieces only. The sample
// pieces are kept so old links still open, but they appear in no list.
const FILE_ARTICLES: DemoArticle[] = REAL_ARTICLES;
const FILE_UNLISTED: DemoArticle[] = [...DEMO_ARTICLES, ...DEMO_UNLISTED];

/** The real news stories shown in the sample newsletter edition, in order. */
const EDITION_STORIES = [
  "pta-says-tiktok-ban-notice-is-fake",
  "youtube-ai-music-replace-song-copyright-claims-more-countries",
  "instagram-tests-features-90-minute-horizontal-videos",
  "youtube-tests-20-dollar-payout-threshold-india-indonesia",
];

function demoArticles(source: DemoArticle[] = FILE_ARTICLES): PublicArticle[] {
  return source.map((a) => {
    const category = DEMO_CATEGORIES.find((c) => c.slug === a.category);
    return {
      id: a.slug,
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt,
      content: a.content,
      featured_image: a.featured_image ?? null,
      featured_image_alt: a.featured_image_alt ?? null,
      featured_image_credit: a.featured_image_credit ?? null,
      content_type: a.content_type,
      geography: a.geography,
      creator_type: a.creator_type,
      is_featured: Boolean(a.is_featured),
      why_it_matters: a.why_it_matters,
      key_takeaways: a.key_takeaways,
      source_name: a.source_name ?? null,
      source_url: a.source_url ?? null,
      source_author: a.source_author ?? null,
      original_published_at: a.original_published_at ?? null,
      published_at: a.published_at,
      updated_at: a.published_at,
      is_demo: a.is_demo ?? true,
      category: category ? { name: category.name, slug: category.slug } : null,
      tags: [],
    };
  }).sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
}

function demoEdition(): Edition {
  const articles = demoArticles();
  const stories = EDITION_STORIES.map((slug) => articles.find((a) => a.slug === slug)).filter(
    (a): a is PublicArticle => Boolean(a),
  );
  return {
    id: "demo-edition",
    ...DEMO_EDITION,
    preview_text: "A sample of the weekday briefing, made from real stories on the site.",
    introduction:
      "This is a sample edition. It shows the format of The Creator Brief: a handful of developments, each with a short explanation and why it matters for creators in Pakistan. The stories in it are real and link to the full pieces.",
    content: stories.map((a) => ({
      id: `sample-${a.slug}`,
      kind: "story" as const,
      label: "",
      article_id: null,
      headline: a.title,
      summary: a.excerpt ?? "",
      why_it_matters: a.why_it_matters ?? "",
      link_url: `/articles/${a.slug}`,
      source_name: a.source_name ?? "",
      source_url: a.source_url ?? "",
    })),
    status: "sent",
    scheduled_at: null,
    approved_by: null,
    approved_at: null,
    recipients_count: 0,
    delivered_count: 0,
    failed_count: 0,
    send_error: null,
    created_by: null,
    created_at: DEMO_EDITION.sent_at,
    updated_at: DEMO_EDITION.sent_at,
    is_demo: true,
  };
}

// --- Articles --------------------------------------------------------------

export type ArticleQuery = {
  section?: Section;
  contentTypes?: ContentType[];
  geography?: Geography;
  creatorType?: CreatorType;
  categorySlug?: string;
  excludeIds?: string[];
  page?: number;
  pageSize?: number;
};

export type ArticlePage = { items: PublicArticle[]; total: number; pageSize: number };

type RawArticle = Omit<PublicArticle, "tags" | "category"> & {
  category: PublicArticle["category"] | PublicArticle["category"][];
  tags?: { tag: { name: string; slug: string } | null }[];
};

function normalise(row: RawArticle): PublicArticle {
  const category = Array.isArray(row.category) ? (row.category[0] ?? null) : row.category;
  return {
    ...row,
    key_takeaways: row.key_takeaways ?? [],
    category,
    tags: (row.tags ?? []).flatMap((t) => (t.tag ? [t.tag] : [])),
  };
}

export async function listArticles(query: ArticleQuery = {}): Promise<ArticlePage> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.articles);

  const pageSize = query.pageSize ?? PAGE_SIZE;
  const page = Math.max(1, query.page ?? 1);
  const types = query.contentTypes ?? (query.section ? contentTypesIn(query.section) : undefined);

  const supabase = getPublicClient();
  if (!supabase) {
    let items = demoArticles();
    if (types) items = items.filter((a) => types.includes(a.content_type));
    if (query.geography) items = items.filter((a) => a.geography === query.geography);
    if (query.creatorType) items = items.filter((a) => a.creator_type === query.creatorType);
    if (query.categorySlug) items = items.filter((a) => a.category?.slug === query.categorySlug);
    if (query.excludeIds?.length) items = items.filter((a) => !query.excludeIds!.includes(a.id));
    const start = (page - 1) * pageSize;
    return { items: items.slice(start, start + pageSize), total: items.length, pageSize };
  }

  let categoryId: string | undefined;
  if (query.categorySlug) {
    const { data } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", query.categorySlug)
      .maybeSingle();
    if (!data) return { items: [], total: 0, pageSize };
    categoryId = data.id;
  }

  let q = supabase
    .from("articles")
    .select(CARD_FIELDS, { count: "exact" })
    .eq("status", "published")
    .lte("published_at", new Date().toISOString());

  if (types) q = q.in("content_type", types);
  if (query.geography) q = q.eq("geography", query.geography);
  if (query.creatorType) q = q.eq("creator_type", query.creatorType);
  if (categoryId) q = q.eq("category_id", categoryId);
  if (query.excludeIds?.length) q = q.not("id", "in", `(${query.excludeIds.join(",")})`);

  const from = (page - 1) * pageSize;
  const { data, count, error } = await q
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) {
    console.error("[data] listArticles failed:", error.message);
    return { items: [], total: 0, pageSize };
  }
  return {
    items: ((data ?? []) as unknown as RawArticle[]).map(normalise),
    total: count ?? 0,
    pageSize,
  };
}

export async function getArticleBySlug(slug: string): Promise<PublicArticle | null> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.articles);

  const supabase = getPublicClient();
  if (!supabase) {
    // Unlisted samples (voice trials) open by link but never appear in lists.
    return [...demoArticles(), ...demoArticles(FILE_UNLISTED)].find((a) => a.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("articles")
    .select(DETAIL_FIELDS)
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();

  if (error) {
    console.error("[data] getArticleBySlug failed:", error.message);
    return null;
  }
  return data ? normalise(data as unknown as RawArticle) : null;
}

/** Slugs for build-time prerendering and the sitemap. */
export async function listPublishedSlugs(
  limit = 1000,
): Promise<{ slug: string; updated_at: string; is_demo: boolean }[]> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.articles);

  const supabase = getPublicClient();
  if (!supabase) {
    return [...demoArticles(), ...demoArticles(FILE_UNLISTED)].map((a) => ({
      slug: a.slug,
      updated_at: a.updated_at,
      is_demo: a.is_demo,
    }));
  }

  const { data, error } = await supabase
    .from("articles")
    .select("slug,updated_at,is_demo")
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("[data] listPublishedSlugs failed:", error.message);
    return [];
  }
  return data ?? [];
}

export type HomepageData = {
  /** The top story. */
  lead: PublicArticle | null;
  /** "Today in 60 seconds": the newest news stories after the lead. */
  brief: PublicArticle[];
  caseStudy: PublicArticle | null;
  interview: PublicArticle | null;
  guide: PublicArticle | null;
  /** Everything else, newest first. */
  more: PublicArticle[];
};

/**
 * One screen of the homepage. With a creator type it is the same screen for
 * one audience (/for/youtube and so on).
 */
export async function getHomepageData(creatorType?: CreatorType): Promise<HomepageData> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.articles);

  const lead = await getFeaturedArticle(creatorType);
  const skipLead = lead ? [lead.id] : [];
  const one = async (section: Section) =>
    (await listArticles({ section, creatorType, excludeIds: skipLead, pageSize: 1 })).items[0] ?? null;

  const [brief, caseStudy, interview, guide] = await Promise.all([
    listArticles({ section: "news", creatorType, excludeIds: skipLead, pageSize: 3 }).then((r) => r.items),
    one("case-studies"),
    one("interviews"),
    one("guides"),
  ]);

  const shown = [lead, ...brief, caseStudy, interview, guide].flatMap((a) => (a ? [a.id] : []));
  const more = shown.length
    ? (await listArticles({ creatorType, excludeIds: shown, pageSize: 9 })).items
    : [];

  return { lead, brief, caseStudy, interview, guide, more };
}

async function getFeaturedArticle(creatorType?: CreatorType): Promise<PublicArticle | null> {
  const supabase = getPublicClient();
  if (!supabase) {
    const all = demoArticles().filter((a) => !creatorType || a.creator_type === creatorType);
    return all.find((a) => a.is_featured) ?? all[0] ?? null;
  }
  let q = supabase
    .from("articles")
    .select(CARD_FIELDS)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString());
  if (creatorType) q = q.eq("creator_type", creatorType);
  const { data, error } = await q
    .order("is_featured", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error("[data] getFeaturedArticle failed:", error.message);
    return null;
  }
  return data ? normalise(data as unknown as RawArticle) : null;
}

export async function getRelatedArticles(article: PublicArticle, limit = 3): Promise<PublicArticle[]> {
  const sameType = await listArticles({
    contentTypes: [article.content_type],
    excludeIds: [article.id],
    pageSize: limit,
  });
  return sameType.items;
}

// --- Categories ------------------------------------------------------------

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.categories);

  const supabase = getPublicClient();
  if (!supabase) {
    return DEMO_CATEGORIES.map((c, i) => ({ id: c.slug, ...c, sort_order: i }));
  }
  const { data, error } = await supabase
    .from("categories")
    .select("id,name,slug,description,sort_order")
    .order("sort_order")
    .order("name");
  if (error) {
    console.error("[data] getCategories failed:", error.message);
    return [];
  }
  return data ?? [];
}

// --- Newsletter editions (sent only) ---------------------------------------

export async function getLatestSentEdition(type?: NewsletterType): Promise<Edition | null> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.editions);

  const supabase = getPublicClient();
  if (!supabase) return !type || type === "creator_brief" ? demoEdition() : null;

  let q = supabase.from("newsletter_editions").select("*").eq("status", "sent");
  if (type) q = q.eq("newsletter_type", type);
  const { data, error } = await q.order("sent_at", { ascending: false }).limit(1).maybeSingle();
  if (error) {
    console.error("[data] getLatestSentEdition failed:", error.message);
    return null;
  }
  return (data as Edition) ?? null;
}

export async function listSentEditions(limit = 12): Promise<Edition[]> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.editions);

  const supabase = getPublicClient();
  if (!supabase) return [demoEdition()];
  const { data, error } = await supabase
    .from("newsletter_editions")
    .select("*")
    .eq("status", "sent")
    .order("sent_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("[data] listSentEditions failed:", error.message);
    return [];
  }
  return (data as Edition[]) ?? [];
}

export async function getSentEditionBySlug(slug: string): Promise<Edition | null> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.editions);

  const supabase = getPublicClient();
  if (!supabase) return slug === DEMO_EDITION.slug ? demoEdition() : null;
  const { data, error } = await supabase
    .from("newsletter_editions")
    .select("*")
    .eq("slug", slug)
    .eq("status", "sent")
    .maybeSingle();
  if (error) {
    console.error("[data] getSentEditionBySlug failed:", error.message);
    return null;
  }
  return (data as Edition) ?? null;
}

// --- Site settings and static pages ----------------------------------------

const EMPTY_SETTINGS: SiteSettings = {
  contact_email: null,
  instagram_url: null,
  youtube_url: null,
  linkedin_url: null,
  x_url: null,
  tiktok_url: null,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.settings);

  const supabase = getPublicClient();
  if (!supabase) return EMPTY_SETTINGS;
  const { data, error } = await supabase
    .from("site_settings")
    .select("contact_email,instagram_url,youtube_url,linkedin_url,x_url,tiktok_url")
    .eq("id", 1)
    .maybeSingle();
  if (error) {
    console.error("[data] getSiteSettings failed:", error.message);
    return EMPTY_SETTINGS;
  }
  return data ?? EMPTY_SETTINGS;
}

export async function getStaticPage(slug: string): Promise<StaticPage | null> {
  "use cache";
  cacheLife(EDITORIAL_CACHE);
  cacheTag(CACHE_TAGS.pages);

  const fallback = DEFAULT_PAGES[slug]
    ? { slug, ...DEFAULT_PAGES[slug], updated_at: null }
    : null;

  const supabase = getPublicClient();
  if (!supabase) return fallback;
  const { data, error } = await supabase
    .from("pages")
    .select("slug,title,content,updated_at")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("[data] getStaticPage failed:", error.message);
    return fallback;
  }
  return data ?? fallback;
}
