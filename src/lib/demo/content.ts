/**
 * DEMONSTRATION CONTENT
 *
 * Used in two places only:
 *  1. As a stand-in data source when Supabase is not configured, so the public
 *     site can be designed and reviewed locally.
 *  2. By Settings → "Load demonstration content" in the admin dashboard, which
 *     inserts these rows flagged `is_demo = true` so they can be removed in
 *     one click before launch.
 *
 * Every piece is illustrative. News items describe generic, unnamed actors and
 * are not reports of real events. No statistics, earnings or quotations are
 * invented. Each body opens with a visible demonstration notice.
 */

import type { ContentType, CreatorType, Geography } from "../constants";
import type { EditionBlock } from "../types";

const NOTE =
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

const d = (day: number, hour = 9) =>
  new Date(Date.UTC(2026, 10, day, hour - 5, 0, 0)).toISOString();

export const DEMO_ARTICLES: DemoArticle[] = [
  {
    slug: "demo-short-video-revenue-share-rules",
    title: "A major video platform rewrites its revenue-share rules for short videos",
    excerpt:
      "Payouts would move from a shared pool towards per-video ad revenue. For creators who post daily, the detail of how music and reposts are treated matters more than the headline.",
    content: `${NOTE}

When a platform changes how short videos are paid, the announcement usually leads with a single number. The parts that decide what creators actually earn sit further down: which views count, how licensed music is deducted, and whether reposted clips qualify at all.

## What a change like this involves

Short-video payouts have generally worked through a shared pool. Advertising revenue is collected across the feed, then divided between eligible creators according to their share of views. A move to per-video revenue ties each payout more closely to the ads shown around a specific video.

## What to check first

- **Eligibility.** Thresholds for joining a partner programme often differ by country.
- **Music.** Tracks from a licensed library can reduce the creator's share of a video's revenue.
- **Originality rules.** Reused or lightly edited clips are commonly excluded.

## How we would cover it

A real version of this story would link to the platform's own announcement, quote the policy text directly and state clearly which details were confirmed and which were still unknown at the time of writing.`,
    content_type: "news",
    category: "platforms",
    geography: "global",
    creator_type: "short_form",
    is_featured: true,
    why_it_matters:
      "Partner-programme rules are set country by country. Pakistani creators need to check local eligibility before planning around any payout change.",
    key_takeaways: [
      "Headline payout numbers rarely describe what an individual creator will earn.",
      "Music licensing and originality rules shape short-video revenue.",
      "Eligibility varies by country and should be checked at the source.",
    ],
    source_name: "Illustrative example",
    published_at: d(30, 9),
  },
  {
    slug: "demo-karachi-podcast-studios-first-time-hosts",
    title: "Podcast studios in Karachi are filling up with first-time hosts",
    excerpt:
      "Rentable studios lower the cost of a first episode. The harder question for new shows is what happens after episode ten.",
    content: `${NOTE}

Rentable podcast studios have changed the starting line for new shows. A host can book a room with cameras, microphones and an editor for a few hours and leave with a finished episode.

## The appeal

Video podcasts are expensive to set up at home. Studios turn that fixed cost into a per-episode fee, which suits anyone testing a format before committing to equipment.

## The catch

Studios solve production. They do not solve guests, research, distribution or a reason for a viewer to return next week. Shows that last tend to settle those questions early.

## What a real report would add

Named studio owners, booking data they are willing to share on the record, and the experience of hosts at different stages.`,
    content_type: "news",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "podcast",
    why_it_matters:
      "Lower production costs mean more Pakistani shows will launch. Standing out will depend on format and consistency, not equipment.",
    key_takeaways: [
      "Studios convert a large upfront cost into a per-episode fee.",
      "Production quality is no longer the main differentiator.",
      "Format, guests and distribution decide whether a show lasts.",
    ],
    source_name: "Illustrative example",
    published_at: d(29, 15),
  },
  {
    slug: "demo-gulf-brands-year-long-creator-deals",
    title: "Brands in the Gulf are swapping one-off posts for year-long creator deals",
    excerpt:
      "Longer contracts give creators predictable income and give brands a familiar face. They also bring exclusivity clauses that need careful reading.",
    content: `${NOTE}

A single sponsored post is easy to buy and easy to forget. Marketers who want sustained attention increasingly prefer ambassador-style agreements that run for months.

## What changes in a long-term deal

- **Payment** is usually spread across the term, sometimes with a performance component.
- **Exclusivity** often prevents the creator from working with competing brands.
- **Usage rights** may allow the brand to run the creator's content as paid advertising.

## Reading the contract

The value of a long-term deal depends on what the creator gives up. A wide exclusivity clause can cost more in lost work than the contract pays.`,
    content_type: "news",
    category: "brand-partnerships",
    geography: "middle_east",
    creator_type: "brands_agencies",
    why_it_matters:
      "Gulf brands regularly work with Pakistani and diaspora creators. Understanding exclusivity and usage rights is essential before signing.",
    key_takeaways: [
      "Long-term deals trade flexibility for predictable income.",
      "Exclusivity and usage rights are where most of the value is decided.",
      "Price the work you will have to turn down.",
    ],
    source_name: "Illustrative example",
    published_at: d(28, 11),
  },
  {
    slug: "demo-edtech-creator-free-channel-paid-cohort",
    title: "An education creator turns a free channel into a paid cohort programme",
    excerpt:
      "Free lessons build trust at scale. A small paid cohort, with deadlines and feedback, is where the business sits.",
    content: `${NOTE}

Education creators face a familiar problem. The audience arrives for free lessons, and advertising revenue on tutorial content is modest. A cohort programme offers a different model: a limited group, a fixed schedule and direct feedback.

## Why cohorts work

Recorded lessons are abundant. Accountability is scarce. Learners pay for deadlines, peers and someone who will review their work.

## The trade-off

Cohorts do not scale the way videos do. Each intake demands the creator's time, which caps revenue unless teaching assistants or alumni mentors are brought in.`,
    content_type: "news",
    category: "monetisation",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "Pakistan has a large audience for skills content in Urdu and English. Cohorts are one of the few models that do not depend on platform ad rates.",
    key_takeaways: [
      "Free content builds the audience; structure and feedback earn the revenue.",
      "Cohorts sell accountability rather than information.",
      "Time is the limiting factor, so plan for support staff early.",
    ],
    source_name: "Illustrative example",
    published_at: d(27, 10),
  },
  {
    slug: "demo-live-commerce-sellers-becoming-creators",
    title: "In Southeast Asia, live-commerce sellers are becoming full-time creators",
    excerpt:
      "Shop owners who went live to move stock are discovering that the audience is the asset. Some now sell other people's products.",
    content: `${NOTE}

Live shopping began as a sales channel. For some sellers it has turned into a media business, with a regular schedule, recurring viewers and brands paying for a slot in the stream.

## From shop to show

The shift happens when viewers return for the host, not the discount. At that point the seller can represent other brands and earn commission or fees.

## What it takes

A reliable schedule, product knowledge and a way to handle orders and returns without losing the audience's trust.`,
    content_type: "news",
    category: "monetisation",
    geography: "southeast_asia",
    creator_type: "short_form",
    why_it_matters:
      "Live selling is growing among Pakistani small businesses on social platforms. The Southeast Asian path shows where that can lead.",
    key_takeaways: [
      "An audience that returns for the host is worth more than a single sale.",
      "Live commerce blurs the line between retailer and creator.",
      "Fulfilment and trust are the hard parts.",
    ],
    source_name: "Illustrative example",
    published_at: d(26, 14),
  },
  {
    slug: "demo-newsletter-platform-sponsorship-marketplace",
    title: "A newsletter platform adds a sponsorship marketplace for small writers",
    excerpt:
      "Built-in ad matching promises income without a sales team. Writers should compare the platform's cut with selling direct.",
    content: `${NOTE}

Selling sponsorships is a job in itself. A marketplace inside the publishing tool removes the outreach: advertisers browse newsletters by audience, and the platform handles booking and payment.

## The benefit

Small publications can earn from sponsorship before they are large enough to attract advertisers on their own.

## The cost

The platform takes a percentage, and the writer has less control over which brands appear. Direct deals usually pay more per placement once a publication has a clear niche.`,
    content_type: "news",
    category: "tools-ai",
    geography: "global",
    creator_type: "creator_business",
    why_it_matters:
      "Newsletters are an underused format in Pakistan. Tools that handle ad sales lower the barrier, though payout options for local writers need checking.",
    key_takeaways: [
      "Marketplaces trade margin for convenience.",
      "Direct sponsorships pay better once a niche is established.",
      "Check payout methods available in your country.",
    ],
    source_name: "Illustrative example",
    published_at: d(25, 9),
  },
  {
    slug: "demo-survey-where-creator-income-comes-from",
    title: "A new creator survey asks where the income really comes from",
    excerpt:
      "Research on creator earnings is only as good as its sample. Here is how to read a survey before quoting it.",
    content: `${NOTE}

Surveys of creator income are widely shared and often misread. Before repeating a figure, it helps to ask four questions.

## Who was asked?

A survey run by a creator-tools company reaches that company's customers, who may not resemble creators in general.

## How was income defined?

Revenue and profit are different. So are full-time and part-time creators.

## Where were they?

Results from one market rarely transfer to another. Advertising rates, payment access and brand budgets vary widely.

## What is the sample size?

A small sample can still be useful, but percentages drawn from it deserve caution.`,
    content_type: "research_report",
    category: "policy-industry",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Most published creator-income research covers North America and Europe. Treat the numbers as context, not as a forecast for Pakistan.",
    key_takeaways: [
      "Check who ran the survey and who answered it.",
      "Separate revenue from profit, and full-time from part-time.",
      "Do not transfer figures between markets without evidence.",
    ],
    source_name: "Illustrative example",
    published_at: d(24, 12),
  },
  {
    slug: "demo-local-brands-usage-rights-contracts",
    title: "Local brands are starting to ask creators for usage rights",
    excerpt:
      "A clause allowing a brand to run your video as an advert changes what the deal is worth. Many creators sign it without pricing it.",
    content: `${NOTE}

Usage rights let a brand reuse a creator's content beyond the original post: in paid adverts, on its own channels or in stores. The clause is often a single sentence.

## Why it matters

Paid usage extends the life and reach of the content. That has a value separate from the fee for making it.

## What to agree

- **Where** the content can run.
- **How long** the brand may use it.
- **Whether** it can be edited.

A defined term and a list of channels protect both sides.`,
    content_type: "news",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "As Pakistani brands professionalise their influencer marketing, contracts are getting longer. Creators who understand usage rights negotiate better fees.",
    key_takeaways: [
      "Usage rights are a separate thing of value from the content fee.",
      "Always define channels, duration and edit permissions.",
      "Open-ended usage is worth more than a fixed term.",
    ],
    source_name: "Illustrative example",
    published_at: d(23, 16),
  },
  {
    slug: "demo-interview-breakdown-solo-podcaster-planning",
    title: "How a solo podcaster plans a year of episodes",
    excerpt:
      "A breakdown of the planning habits that keep a one-person show on schedule: batching, a guest pipeline and a rule for when to skip a week.",
    content: `${NOTE}

Interview breakdowns on this site take a long conversation and pull out what a working creator can use. A real breakdown links to the original interview and attributes every idea to the person who said it.

## 1. Batch by task, not by episode

Recording several episodes in one session, then editing them together, removes the daily cost of switching between jobs.

## 2. Keep a guest pipeline

A simple list with three columns is enough: people to invite, people who have agreed, and recordings scheduled. The aim is never to be one cancellation away from an empty week.

## 3. Decide the skip rule in advance

Consistent shows still miss weeks. Deciding beforehand what counts as a good reason prevents a missed week from turning into a missed month.

## 4. Review quarterly

Every three months, check which episodes held attention and which did not, then adjust the guest list.`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "global",
    creator_type: "podcast",
    why_it_matters:
      "Many Pakistani podcasts are run by one person alongside a job. Planning systems matter more when there is no team to absorb a bad week.",
    key_takeaways: [
      "Batch recording and editing to cut switching costs.",
      "Maintain a guest pipeline with at least a month of cover.",
      "Agree your own rule for skipping a week before you need it.",
      "Review what worked every quarter.",
    ],
    source_name: "Illustrative example",
    published_at: d(29, 10),
  },
  {
    slug: "demo-interview-breakdown-pricing-first-course",
    title: "A YouTube educator on pricing a first course",
    excerpt:
      "The lessons from one educator's account of moving from free tutorials to a paid product, and why the first price was too low.",
    content: `${NOTE}

Pricing a first product is where many education creators stall. This sample breakdown shows the structure we use: the claim, the reasoning and what to do with it.

## Start with the outcome

Learners pay for a result. A course framed around what the student will be able to do is easier to price than one framed around hours of video.

## Low prices attract the wrong signal

A very low price can suggest low value and bring in buyers who do not finish. Completion, not sales, is what produces testimonials.

## Sell to the existing audience first

A small first launch to people who already watch the channel gives honest feedback before any advertising spend.

## Raise the price with proof

Each cohort that finishes is evidence. Prices can rise as that evidence builds.`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "Pricing in rupees for a local audience and in dollars for an overseas one are different decisions. Deciding which audience the course serves comes first.",
    key_takeaways: [
      "Price the outcome, not the hours.",
      "Completion rates matter more than launch-day sales.",
      "Launch small to your own audience and raise prices as proof builds.",
    ],
    source_name: "Illustrative example",
    published_at: d(26, 10),
  },
  {
    slug: "demo-case-study-recipe-reels-to-spice-brand",
    title: "From recipe Reels to a packaged spice brand",
    excerpt:
      "How a food creator's most-asked question became a product line, and what the first production run taught them.",
    content: `${NOTE}

Case studies follow one creator business from idea to result. A published case study is based on interviews and documents, with figures included only when the creator confirms them.

## The signal

The idea came from the comments. Viewers kept asking which spice mix was used. Repeated, specific questions are one of the clearest signs of demand a creator can get.

## The first run

A small first batch limited the risk. It also exposed the problems that only appear with real orders: packaging that leaked, courier delays and returns.

## Distribution

Sales began through direct messages and moved to a simple online store. Retail came later, once repeat orders showed the product could sell without a video behind it.

## What carried over from content

The creator's on-camera use of the product worked as a continuous demonstration. The audience already trusted the recipes.`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "creator_business",
    why_it_matters:
      "Food is one of Pakistan's strongest content categories. Products built on audience trust can reach customers that advertising alone would struggle to win.",
    key_takeaways: [
      "Repeated audience questions are demand signals.",
      "Start with a small batch to find operational problems cheaply.",
      "Repeat orders, not launch sales, show a product can stand alone.",
    ],
    source_name: "Illustrative example",
    published_at: d(27, 13),
  },
  {
    slug: "demo-case-study-tech-reviewer-membership-tier",
    title: "A tech reviewer's membership tier, one year in",
    excerpt:
      "Memberships promised stable income outside the algorithm. A year on, the lesson is that members pay for access, not extra videos.",
    content: `${NOTE}

Channel memberships look simple: offer perks, collect a monthly fee. In practice the perk that keeps members is rarely the one creators expect.

## What was offered

Early access to reviews, a members-only chat and a monthly question-and-answer session.

## What members used

The chat and the live sessions. Early access mattered far less than direct contact with the reviewer and with each other.

## The cost

Community takes time every week. The creator set fixed hours for it so that it did not crowd out the main channel.`,
    content_type: "case_study",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "Membership features and local payment support differ by country. Where they are limited, creators often run communities on messaging apps with manual payments.",
    key_takeaways: [
      "Members stay for access and community.",
      "Budget weekly time for the community before launching.",
      "Check which membership tools support your country.",
    ],
    source_name: "Illustrative example",
    published_at: d(22, 11),
  },
  {
    slug: "demo-playbook-rate-card-brands-will-read",
    title: "Writing a rate card that brands will actually read",
    excerpt:
      "One page, four sections. What to include, what to leave out and how to present prices without boxing yourself in.",
    content: `${NOTE}

A rate card answers a brand manager's first three questions before they have to ask: who watches you, what you offer and what it costs.

## 1. Audience in one paragraph

Who follows you, where they are and what they come to you for. Use your platform analytics and state the date they were taken.

## 2. Formats you offer

List each deliverable separately: a dedicated video, an integrated mention, a set of stories, a post. Describe what the brand receives.

## 3. Prices as starting points

Give a "from" price for each format. It signals your range while leaving room for scope, exclusivity and usage rights.

## 4. Terms

Payment schedule, number of revision rounds and how long the brand may reuse the content.

## What to leave out

Vanity metrics, long biographies and any number you could not show a screenshot for.`,
    content_type: "practical_guide",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Many deals in Pakistan are still agreed over WhatsApp. A clear one-page rate card speeds up the conversation and sets a professional tone.",
    key_takeaways: [
      "Keep it to one page.",
      "Separate each deliverable and give a starting price.",
      "State payment terms, revisions and usage up front.",
      "Only include numbers you can evidence.",
    ],
    source_name: "Illustrative example",
    published_at: d(28, 9),
  },
  {
    slug: "demo-playbook-sponsorship-pitch-email-structure",
    title: "The five-part structure of a sponsorship pitch email",
    excerpt:
      "A short pitch that shows you understand the brand beats a long one about yourself. Here is a structure to adapt.",
    content: `${NOTE}

Brand inboxes are crowded. A pitch that can be understood in thirty seconds has a better chance of a reply.

## 1. A specific subject line

Name the brand and the idea, not "Collaboration".

## 2. Why this brand

One sentence showing you know what they sell and who they sell to.

## 3. The idea

What you would make, in which format, and why your audience would care.

## 4. Proof

One or two relevant results or examples, with links.

## 5. A clear next step

Offer to send a rate card or suggest a short call.

Keep the whole email under 150 words.`,
    content_type: "practical_guide",
    category: "brand-partnerships",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Creators who pitch brands directly, instead of waiting to be approached, build a pipeline that does not depend on agencies.",
    key_takeaways: [
      "Lead with the brand's interest, not your biography.",
      "Pitch one concrete idea.",
      "End with a single, easy next step.",
    ],
    source_name: "Illustrative example",
    published_at: d(21, 10),
  },
  {
    slug: "demo-explainer-five-ways-creators-earn",
    title: "The five ways creators earn, and how they fit together",
    excerpt:
      "Advertising, sponsorship, audience payments, products and services. Most sustainable creator businesses combine at least three.",
    content: `${NOTE}

Creator income comes from a small number of sources. Understanding each one makes it easier to decide what to build next.

## 1. Platform advertising

The platform sells adverts and shares revenue. It scales with views and is the least within a creator's control.

## 2. Sponsorship

A brand pays for access to the audience. Income depends on niche and trust more than raw reach.

## 3. Audience payments

Memberships, subscriptions and tips. A small share of viewers pay directly for more access.

## 4. Products

Courses, merchandise, physical goods or software. Higher effort, higher margin and an asset the creator owns.

## 5. Services

Consulting, speaking, production or agency work. Limited by time, but often the fastest to start.

## How they combine

Advertising and sponsorship follow attention. Products and services follow trust. A mix protects against a change in any single one.`,
    content_type: "industry_insight",
    category: "monetisation",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Platform ad rates for Pakistani audiences are comparatively low, which makes sponsorship, products and services more important here than in higher-rate markets.",
    key_takeaways: [
      "There are five core income sources.",
      "Advertising follows attention; products follow trust.",
      "A mix of at least three reduces platform risk.",
    ],
    source_name: "Illustrative example",
    published_at: d(25, 13),
  },
  {
    slug: "demo-explainer-cpm-rpm-earnings-vs-views",
    title: "CPM, RPM and why your earnings do not match your views",
    excerpt:
      "Two acronyms explain most of the confusion about video income. One describes what advertisers pay, the other what you receive.",
    content: `${NOTE}

Two creators with the same views can earn very different amounts. The explanation usually sits in two measures.

## CPM: what advertisers pay

Cost per mille is the price an advertiser pays for a thousand ad impressions. It varies with the viewer's country, the topic and the time of year.

## RPM: what you receive

Revenue per mille is what the creator earns per thousand views after the platform's share, counting all views including those with no advert.

## Why they differ

Not every view shows an advert, and the platform keeps part of the revenue. RPM is therefore always lower than CPM.

## What moves the numbers

- **Audience location.** Advertisers pay more to reach some markets than others.
- **Topic.** Finance and business content generally attracts higher rates than entertainment.
- **Season.** Rates tend to rise ahead of major shopping periods.`,
    content_type: "industry_insight",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "A channel with a largely Pakistani audience will usually see a lower RPM than one with viewers abroad. Language and topic choices affect who watches.",
    key_takeaways: [
      "CPM is what advertisers pay; RPM is what you earn.",
      "RPM is always lower than CPM.",
      "Audience location, topic and season move both.",
    ],
    source_name: "Illustrative example",
    published_at: d(20, 10),
  },
];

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
