/**
 * DEMONSTRATION CONTENT
 *
 * Used in two places only:
 *  1. As a stand-in data source when Supabase is not configured, so the public
 *     site can be designed and reviewed before launch.
 *  2. By Settings → "Load demonstration content" in the admin dashboard, which
 *     inserts these rows flagged `is_demo = true` so they can be removed in
 *     one click before launch.
 *
 * Forty sample pieces, ten per section, written so the owner can judge the
 * voice and the format of each section (see ./shared.ts for both). Every piece
 * is illustrative. News items describe generic, unnamed actors and are not
 * reports of real events. No statistics or earnings are invented, and nothing
 * is attributed to a real person. The Q&A samples contain answers written to
 * show the format, and each one says so on the page. Each body opens with a visible
 * demonstration notice.
 */

import type { EditionBlock } from "../types";
import { CASE_STUDIES } from "./articles/case-studies";
import { INTERVIEWS } from "./articles/interviews";
import { NEWS } from "./articles/news";
import { TRIALS } from "./articles/trials";
import { d, type DemoArticle } from "./shared";

export { DEMO_CATEGORIES, type DemoArticle } from "./shared";

// The ten guides were promoted to real content on 1 December 2026 (src/lib/content/guides.ts).
export const DEMO_ARTICLES: DemoArticle[] = [...NEWS, ...INTERVIEWS, ...CASE_STUDIES];

/**
 * Sample pieces that can be opened by link but are left out of every list
 * (voice trials). Not loaded into the database by Settings.
 */
export const DEMO_UNLISTED: DemoArticle[] = TRIALS;

const block = (
  slug: string,
  label = "",
): EditionBlock => {
  const a = DEMO_ARTICLES.find((x) => x.slug === slug)!;
  return {
    id: `demo-${slug}`,
    kind: "story",
    label,
    article_id: null,
    headline: a.title,
    summary: a.excerpt,
    why_it_matters: a.why_it_matters,
    link_url: `/articles/${a.slug}`,
    source_name: a.source_name ?? "",
    source_url: "",
  };
};

export const DEMO_EDITION = {
  title: "The Creator Brief: sample edition",
  slug: "demo-creator-brief-sample-edition",
  newsletter_type: "creator_brief" as const,
  subject: "The Creator Brief: sample edition",
  preview_text: "A demonstration of the weekday briefing format.",
  introduction:
    "This is a demonstration edition. It shows the format of The Creator Brief: a handful of developments, each with a short explanation and why it matters for creators in Pakistan.",
  content: [
    block("demo-short-video-revenue-share-rules"),
    block("demo-gulf-brands-year-long-creator-deals"),
    block("demo-edtech-creator-free-channel-paid-cohort"),
    block("demo-local-brands-usage-rights-contracts"),
  ],
  sent_at: d(30, 8),
};

// ---------------------------------------------------------------------------
// Default copy for the static pages. These are real site copy (not demo
// content) and are also seeded into the `pages` table by the first migration,
// where they can be edited from Settings → Pages.
// ---------------------------------------------------------------------------

export const DEFAULT_PAGES: Record<string, { title: string; content: string }> = {
  about: {
    title: "About",
    content: `Pakistan Creator Economy is an independent publication about the business of content, written for creators in Pakistan.

We cover YouTubers, podcasters, short-form video creators, educators and creator-led businesses. Our aim is to help Pakistani creators understand how the global creator economy works, learn from people who have built something lasting, and make better decisions about their own work.

## What we publish

- **News.** Creator economy developments and new research, with a short explanation of why each one matters.
- **Interviews.** Long conversations with creators and operators, reduced to the lessons you can use.
- **Case Studies.** How individual creators and creator-led businesses grew and earned.
- **Guides.** Practical playbooks and plain-language explainers.
- **Newsletter.** The Creator Brief on weekdays and The Creator Economy Weekly once a week.

## Our editorial mix

Roughly half of our coverage is global, a third is about Pakistan, and the rest follows nearby markets in South Asia, Southeast Asia and the Middle East.

## How we work

We publish original summaries, analysis and takeaways, and we link to the original source every time. We do not republish other publications' articles. Read our [editorial policy](/editorial-policy) for details.

Everything on this site is free to read.`,
  },
  contact: {
    title: "Contact",
    content: `We want to hear from creators, brands, agencies and readers.

## Tips and story ideas

If you have seen a development that Pakistani creators should know about, or you have a story about your own creator business, tell us.

## Corrections

If we have got something wrong, let us know and we will review it promptly. See our [editorial policy](/editorial-policy) for how corrections are handled.

## Partnerships

For sponsorship and partnership enquiries, get in touch using the details below.`,
  },
  "editorial-policy": {
    title: "Editorial Policy",
    content: `This policy explains how Pakistan Creator Economy sources, writes and corrects what it publishes.

## Original work and attribution

We publish original summaries, analysis and educational takeaways. We do not copy articles from other publications. When a story is based on reporting, research or an interview published elsewhere, we name the source and link to it.

## Accuracy

We do not invent facts, figures, earnings or quotations. Where information could not be verified, we say so. We distinguish clearly between what is confirmed and what is our analysis.

## Use of AI

Our editors use AI tools to help summarise source material and prepare first drafts. AI does not publish anything. Every article, newsletter and social post is reviewed, edited and approved by a person before it goes out, and AI-assisted drafts are only prepared from source material we have actually read.

## Corrections

If we make an error, we correct it and note the change on the article. To report an error, see our [contact page](/contact).

## Independence

Our editorial decisions are made by our editors. Sponsored content, if we publish any, will always be clearly labelled.

## Demonstration content

Pieces labelled "Demo" are placeholders used while the site is being set up. They are illustrative and do not report real events.`,
  },
  privacy: {
    title: "Privacy Policy",
    content: `This policy explains what personal information Pakistan Creator Economy collects and how it is used.

## What we collect

**Newsletter subscribers.** If you subscribe to our newsletters we store your email address, the date you subscribed, the consent wording you agreed to and your subscription status.

**Website visitors.** Our hosting provider processes standard technical information, such as IP address and browser type, in order to deliver the site and keep it secure.

We do not sell personal information.

## How we use it

We use your email address only to send the newsletters you signed up for and occasional service messages about your subscription.

## Unsubscribing

Every email we send includes an unsubscribe link. When you unsubscribe we stop sending you email. You can also ask us to delete your record entirely.

## Service providers

We use third-party services to run the site: a hosting provider, a database provider and an email delivery provider. They process data on our behalf and under their own security and privacy commitments.

## Your choices

You can ask what information we hold about you, ask us to correct it or ask us to delete it. See our [contact page](/contact).

## Changes

We will update this page if our practices change.`,
  },
};
