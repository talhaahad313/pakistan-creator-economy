import type { ContentType, CreatorType, Geography } from "../constants";

/**
 * Shared pieces of the demonstration content: the note that opens every
 * sample story, the sample topics and the shape of a sample article.
 *
 * VOICE. Very human and easy to understand (asked for by the owner on
 * 30 November 2026): short sentences, everyday words, jargon explained the
 * first time it appears. Readers are 16 to 30. On 1 December 2026 the owner
 * chose the Colin and Samir style as the house voice: "we" for the
 * publication, "you" for the reader, conversational, curious, with a clear
 * opinion in every piece.
 *
 * HOUSE FORMATS, modelled on how Colin and Samir's newsletter and courses are
 * built. All forty sample pieces follow them.
 *  - News: plain headline naming who did what; what happened; "By the
 *    numbers"; "Our take"; "Your move".
 *  - Interview: "Q&A: ..." headline; a short introduction; bold questions
 *    with the guest's own answers; "Our take"; "Steal this".
 *  - Case study: a hook question; "The move"; "The part nobody tells you";
 *    "The scoreboard"; "The business model"; "Our take"; "Run the play".
 *  - Guide: "The promise"; "This is for you if"; "By the end you will have";
 *    a named framework in numbered steps, each with a short exercise; a
 *    worksheet to fill in; "Questions we get"; "Our take".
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
  // Used by real stories kept in files (src/lib/content/stories.ts):
  /** Defaults to true. A real, sourced story sets this to false. */
  is_demo?: boolean;
  source_url?: string;
  source_author?: string;
  original_published_at?: string;
  featured_image?: string;
  featured_image_alt?: string;
  featured_image_credit?: string;
};

/** The same shape, used for real stories kept in files until the database is connected. */
export type FileArticle = DemoArticle;

/** A date in November 2026, Pakistan time. */
export const d = (day: number, hour = 9) =>
  new Date(Date.UTC(2026, 10, day, hour - 5, 0, 0)).toISOString();

export const SOURCE = "Illustrative example";

/** Shown under "By the numbers" in sample news, where real figures would go. */
export const NUMBERS_NOTE = "*In a real story, the actual figures go here, each one linked to its source.*";

/** Shown above the questions in every sample Q&A. */
export const QA_NOTE =
  "*This is a sample. The answers below are written to show the format. They are not a real person's words. A real Q&A names the guest, links the full interview and is edited only for length and clarity.*";
