/**
 * Editorial vocabulary shared by the public site, the admin dashboard and the
 * database (the same values are enforced by CHECK constraints in
 * supabase/migrations). Change a value here and in a new migration together.
 */

export const SITE_NAME = "Pakistan Creator Economy";
export const SITE_SHORT_NAME = "PCE";
export const SITE_TAGLINE =
  "What Pakistani creators need to know about the business of content.";
export const SITE_DESCRIPTION =
  "A Pakistan-first publication on the creator economy: news, interview breakdowns, case studies and practical playbooks for YouTubers, podcasters, short-form creators and creator-led businesses.";

/**
 * PREVIEW ONLY: the looks the owner is choosing between. While this list
 * exists a bar at the top of every public page switches between them. Style 6
 * is the real site. 1 to 5 are static homepage previews at /style/<n>. 7 to 9
 * (the owner's TCM Media Festival identity, and two toned-down versions) and
 * 10 (in the spirit of Axios) are working pages under /style/<n> with
 * sections and articles. Before
 * launch: keep the chosen look, then delete this list, StyleSwitcher.tsx and
 * src/app/style.
 */
export const STYLE_OPTIONS = [
  { n: 1, name: "Friendly teacher", href: "/style/1", note: "homepage preview, sample content" },
  { n: 2, name: "Creator show", href: "/style/2", note: "homepage preview, sample content" },
  { n: 3, name: "Documentary", href: "/style/3", note: "homepage preview, sample content" },
  { n: 4, name: "Explainer", href: "/style/4", note: "homepage preview, sample content" },
  { n: 5, name: "Video-first", href: "/style/5", note: "homepage preview, sample content" },
  { n: 6, name: "Signal", href: "/", note: "the full working site" },
  { n: 7, name: "Festival", href: "/style/7", note: "sections and articles open" },
  { n: 8, name: "Festival, calm", href: "/style/8", note: "sections and articles open" },
  { n: 9, name: "Festival, soft yellow", href: "/style/9", note: "sections and articles open" },
  { n: 10, name: "Smart brief", href: "/style/10", note: "sections and articles open" },
] as const;

/**
 * Public sections. Each one is a named destination in the top navigation and
 * has its own page at /<slug>. A section groups one or more content types, so
 * readers pick what they came for by name.
 */
export const SECTIONS = [
  {
    slug: "news",
    label: "News",
    short: "News",
    title: "News",
    allLabel: "All news",
    description:
      "Creator economy developments and new research from Pakistan and the world, each with a short note on why it matters.",
  },
  {
    slug: "interviews",
    label: "Interviews",
    short: "Interviews",
    title: "Interviews",
    allLabel: "All interviews",
    description:
      "Long conversations with creators and operators, reduced to the lessons you can use.",
  },
  {
    slug: "case-studies",
    label: "Case Studies",
    short: "Cases",
    title: "Case Studies",
    allLabel: "All case studies",
    description: "How individual creators and creator-led businesses grew, earned and made their decisions.",
  },
  {
    slug: "guides",
    label: "Guides",
    short: "Guides",
    title: "Guides",
    allLabel: "All guides",
    description: "Step-by-step playbooks and plain-language explainers on how the business of content works.",
  },
] as const;

export type Section = (typeof SECTIONS)[number]["slug"];

/**
 * Navigation: Home, then the four sections. `short` is the label on the phone
 * tab bar. The newsletter is not a tab: it delivers all four sections, so it
 * is the Subscribe button.
 */
export const NAV_ITEMS: { href: string; label: string; short: string }[] = [
  { href: "/", label: "Home", short: "Home" },
  ...SECTIONS.map((s) => ({ href: `/${s.slug}`, label: s.label, short: s.short })),
];

export const CONTENT_TYPES = [
  { value: "news", label: "News", plural: "News", section: "news" },
  {
    value: "research_report",
    label: "Research / Report",
    plural: "Research & Reports",
    section: "news",
  },
  {
    value: "interview_breakdown",
    label: "Interview Breakdown",
    plural: "Interview Breakdowns",
    section: "interviews",
  },
  {
    value: "case_study",
    label: "Creator Case Study",
    plural: "Case Studies",
    section: "case-studies",
  },
  {
    value: "practical_guide",
    label: "Practical Guide",
    plural: "Playbooks",
    section: "guides",
  },
  {
    value: "industry_insight",
    label: "Industry Insight",
    plural: "Explainers",
    section: "guides",
  },
] as const;

export type ContentType = (typeof CONTENT_TYPES)[number]["value"];

export const GEOGRAPHIES = [
  { value: "global", label: "Global" },
  { value: "pakistan", label: "Pakistan" },
  { value: "south_asia", label: "South Asia" },
  { value: "southeast_asia", label: "Southeast Asia" },
  { value: "middle_east", label: "Middle East" },
] as const;

export type Geography = (typeof GEOGRAPHIES)[number]["value"];

/**
 * Who a story is for. `slug` is the public address (/for/<slug>) and `chip`
 * the short label on the "platform" filter readers see.
 */
export const CREATOR_TYPES = [
  { value: "youtube", label: "YouTube", slug: "youtube", chip: "YouTube" },
  { value: "podcast", label: "Podcasting", slug: "podcasts", chip: "Podcasts" },
  { value: "short_form", label: "Instagram & Short-form", slug: "short-form", chip: "Short-form" },
  { value: "educator", label: "Educators", slug: "educators", chip: "Educators" },
  { value: "creator_business", label: "Creator Businesses", slug: "creator-businesses", chip: "Creator businesses" },
  { value: "brands_agencies", label: "Brands & Agencies", slug: "brands", chip: "Brands & agencies" },
] as const;

export type CreatorType = (typeof CREATOR_TYPES)[number]["value"];

export const ARTICLE_STATUSES = [
  { value: "inbox", label: "Inbox" },
  { value: "draft", label: "Draft" },
  { value: "in_review", label: "In Review" },
  { value: "approved", label: "Approved" },
  { value: "published", label: "Published" },
  { value: "rejected", label: "Rejected" },
  { value: "archived", label: "Archived" },
] as const;

export type ArticleStatus = (typeof ARTICLE_STATUSES)[number]["value"];

export const NEWSLETTER_TYPES = [
  {
    value: "creator_brief",
    label: "The Creator Brief",
    cadence: "Weekdays",
    description:
      "Three to five creator economy developments, each with a short explanation and why it matters.",
  },
  {
    value: "weekly",
    label: "The Creator Economy Weekly",
    cadence: "Weekly",
    description:
      "The week's five most important developments, one interview worth watching, one practical lesson, one useful tool and a Pakistan update.",
  },
] as const;

export type NewsletterType = (typeof NEWSLETTER_TYPES)[number]["value"];

export const EDITION_STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "approved", label: "Approved" },
  { value: "sending", label: "Sending" },
  { value: "sent", label: "Sent" },
  { value: "failed", label: "Failed" },
] as const;

export type EditionStatus = (typeof EDITION_STATUSES)[number]["value"];

export const SOURCE_TYPES = [
  { value: "publication", label: "Publication" },
  { value: "newsletter", label: "Newsletter" },
  { value: "platform_blog", label: "Platform blog" },
  { value: "youtube_channel", label: "YouTube channel" },
  { value: "podcast", label: "Podcast" },
  { value: "research", label: "Research / data" },
  { value: "social", label: "Social account" },
  { value: "other", label: "Other" },
] as const;

export type SourceType = (typeof SOURCE_TYPES)[number]["value"];

export const SOURCE_STATUSES = [
  { value: "active", label: "Monitoring" },
  { value: "paused", label: "Paused" },
  { value: "archived", label: "Archived" },
] as const;

export const PRIORITIES = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
] as const;

export const CAROUSEL_TEMPLATES = [
  { value: "breaking_news", label: "Breaking news", kicker: "Creator Economy News" },
  { value: "key_takeaways", label: "Five key takeaways", kicker: "Key Takeaways" },
  { value: "interview_breakdown", label: "Interview breakdown", kicker: "Interview Breakdown" },
  { value: "case_study", label: "Creator case study", kicker: "Case Study" },
  { value: "practical_guide", label: "Practical guide", kicker: "Playbook" },
  { value: "stats_research", label: "Statistics & research", kicker: "By the Numbers" },
] as const;

export type CarouselTemplate = (typeof CAROUSEL_TEMPLATES)[number]["value"];

export const SLIDE_TYPES = [
  { value: "cover", label: "Cover" },
  { value: "context", label: "Context" },
  { value: "point", label: "Key point" },
  { value: "stat", label: "Statistic" },
  { value: "quote", label: "Quote" },
  { value: "pakistan", label: "Why it matters in Pakistan" },
  { value: "cta", label: "Conclusion & CTA" },
] as const;

export type SlideType = (typeof SLIDE_TYPES)[number]["value"];

export const SLIDE_BACKGROUNDS = [
  { value: "light", label: "White" },
  { value: "mist", label: "Off-white" },
  { value: "dark", label: "Forest green" },
  { value: "brand", label: "Lime" },
] as const;

export type SlideBackground = (typeof SLIDE_BACKGROUNDS)[number]["value"];

export const CAROUSEL_WIDTH = 1080;
export const CAROUSEL_HEIGHT = 1350;
export const CAROUSEL_MIN_SLIDES = 3;
export const CAROUSEL_MAX_SLIDES = 12;

export const STATIC_PAGES = [
  { slug: "about", title: "About" },
  { slug: "contact", title: "Contact" },
  { slug: "editorial-policy", title: "Editorial Policy" },
  { slug: "privacy", title: "Privacy Policy" },
] as const;

export type StaticPageSlug = (typeof STATIC_PAGES)[number]["slug"];

/** Text shown under every subscribe form and stored with each subscription. */
export const CONSENT_TEXT =
  "By subscribing you agree to receive The Creator Brief and The Creator Economy Weekly by email. You can unsubscribe at any time using the link in every email.";

export const PAGE_SIZE = 12;

// ---------------------------------------------------------------------------
// Lookup helpers
// ---------------------------------------------------------------------------

function labelOf<T extends readonly { value: string; label: string }[]>(
  list: T,
  value: string | null | undefined,
): string {
  return list.find((item) => item.value === value)?.label ?? "";
}

export const contentTypeLabel = (v?: string | null) => labelOf(CONTENT_TYPES, v);
export const geographyLabel = (v?: string | null) => labelOf(GEOGRAPHIES, v);
export const creatorTypeLabel = (v?: string | null) => labelOf(CREATOR_TYPES, v);
export const statusLabel = (v?: string | null) => labelOf(ARTICLE_STATUSES, v);
export const editionStatusLabel = (v?: string | null) => labelOf(EDITION_STATUSES, v);
export const newsletterTypeLabel = (v?: string | null) => labelOf(NEWSLETTER_TYPES, v);
export const sourceTypeLabel = (v?: string | null) => labelOf(SOURCE_TYPES, v);
export const templateLabel = (v?: string | null) => labelOf(CAROUSEL_TEMPLATES, v);

export function sectionOf(contentType: string): Section {
  return CONTENT_TYPES.find((t) => t.value === contentType)?.section ?? "news";
}

export function getSection(slug: Section) {
  return SECTIONS.find((s) => s.slug === slug)!;
}

export function contentTypesIn(section: Section): ContentType[] {
  return CONTENT_TYPES.filter((t) => t.section === section).map((t) => t.value);
}
