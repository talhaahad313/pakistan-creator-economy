import type { ContentType, CreatorType, Geography } from "../constants";

/**
 * Shared pieces of the demonstration content: the note that opens every
 * sample story, the sample topics and the shape of a sample article.
 *
 * VOICE (asked for by the owner, 30 November 2026): very human and easy to
 * understand. Talk to the reader as "you". Short sentences, everyday words,
 * jargon explained the first time it appears. Readers are 16 to 30.
 *
 * FORMATS (one per section, so readers learn where to look):
 *  - News: what happened, "What changed", "What it means for you",
 *    "What to do now".
 *  - Interview: "Who is talking", "The five lessons", "Try this week".
 *    Lessons are paraphrased; no quotations are invented.
 *  - Case study: "The starting point", "What they did", "What worked",
 *    "What did not", "What you can copy".
 *  - Guide: "The short version", "Step by step", "Common mistakes",
 *    "Quick checklist".
 */

export const NOTE =
  "*Demonstration content. This sample shows how a story is laid out on the site. It does not report a real event, and any people or companies are illustrative.*";

export const DEMO_CATEGORIES = [
  { name: "Monetisation", slug: "monetisation", description: "How creators earn: ads, sponsorships, memberships, products and services." },
  { name: "Platforms", slug: "platforms", description: "Product, policy and payout changes at the platforms creators build on." },
  { name: "Brand Partnerships", slug: "brand-partnerships", description: "Influencer marketing, sponsorship deals and working with agencies." },
  { name: "Creator Businesses", slug: "creator-businesses", description: "Creators building companies, products and teams." },
  { name: "Growth & Audience", slug: "growth-audience", description: "Formats, distribution and audience building." },
  { name: "Tools & AI", slug: "tools-ai", description: "Software and AI that change how content is made and sold." },
  { name: "Policy & Industry", slug: "policy-industry", description: "Regulation, payments and the wider industry." },
] as const;

export type DemoArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  content_type: ContentType;
  category: (typeof DEMO_CATEGORIES)[number]["slug"];
  geography: Geography;
  creator_type: CreatorType | null;
  is_featured?: boolean;
  why_it_matters: string;
  key_takeaways: string[];
  source_name?: string;
  published_at: string;
};

/** A date in November 2026, Pakistan time. */
export const d = (day: number, hour = 9) =>
  new Date(Date.UTC(2026, 10, day, hour - 5, 0, 0)).toISOString();

export const SOURCE = "Illustrative example";
