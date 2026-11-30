# Pakistan Creator Economy

Guidance for Claude Code (and any developer) working in this repository.
Update this file whenever an important project decision changes.

@AGENTS.md

## Product vision

A Pakistan-first knowledge and media platform about the creator economy. It
helps Pakistani creators understand the global creator economy, learn from
successful creators and businesses, and find monetisation models and practical
resources. Free to read.

Coverage: YouTube, podcasting, Instagram and short-form video, educators,
creator-led businesses, influencer marketing, monetisation, platform updates.
Editorial mix: about 50% global, 30% Pakistan, 20% regional (South Asia,
Southeast Asia, Middle East).

### The MVP is three public products, plus a private dashboard

1. **Website** whose top navigation names each kind of content, so readers go
   straight to what they want: News, Interviews, Case Studies, Guides,
   Newsletter (changed from "Latest / Learn / Newsletter" on 30 November 2026
   because the owner found the first version complicated). Sections are
   defined once in `SECTIONS` in `src/lib/constants.ts`; each groups one or
   more content types. Keep the public UI plain: the homepage is one lead
   story plus the same three-card row per section, and a section page has a
   single filter (region). Do not add tabs for future products.
2. **Newsletter system**: The Creator Brief (weekdays) and The Creator Economy
   Weekly, built and sent from the dashboard.
3. **Instagram carousel workflow**: an internal tool that turns approved
   articles into 4:5 carousels and exports PNGs. Posting is manual.

Private dashboard at `/admin`: Dashboard, Articles, Sources, Newsletter,
Instagram Carousels, Subscribers, Settings.

## Technology stack

- **Next.js 16** (App Router, TypeScript, Turbopack) with **Cache Components**
  and Partial Prefetching enabled. This is not the Next.js of older tutorials:
  read `node_modules/next/dist/docs/` before changing data fetching, caching or
  routing.
- **Tailwind CSS v4** (tokens in `src/app/globals.css`, no config file).
- **Supabase**: Postgres, Auth (email + password) and Storage (`media` bucket).
- **Resend** for email, called over HTTP from `src/lib/email/send.ts`.
- **Anthropic API** through `@anthropic-ai/sdk`, behind a provider interface in
  `src/lib/ai/`.
- Hosting: **Vercel**. Source control: **GitHub**.
- Node 20.9+ (Node 22 recommended; `@supabase/supabase-js` warns on Node 20).

## Project structure

```
src/app/(site)/        Public site: home, news, interviews, case-studies, guides, newsletter, articles/[slug], static pages, unsubscribe
src/app/admin/         Dashboard. login/ is public; (panel)/ requires staff
src/app/admin/(panel)/<section>/actions.ts   Server actions for that section
src/app/api/unsubscribe/   One-click unsubscribe endpoint for mail apps
src/app/actions/       Public server actions (subscribe, unsubscribe)
src/components/site/   Public components (cards, covers, filters, forms; SectionPage.tsx is the shared section layout)
src/components/admin/  Dashboard components (editors, UI kit)
src/components/carousel/Slide.tsx   The 1080x1350 slide used for preview AND export
src/lib/constants.ts   Editorial vocabulary: content types, statuses, regions, templates
src/lib/data/public.ts Cached public read layer ("use cache" + tags)
src/lib/auth.ts        requireStaff / requireAdmin / assertStaff / assertAdmin
src/lib/supabase/      public (cookie-less), server (session) and browser clients
src/lib/ai/            provider.ts (interface), anthropic.ts, tasks.ts (prompts), source.ts (safe fetch)
src/lib/email/         render.ts (HTML + text email), send.ts (Resend)
src/lib/carousel/export.ts   html-to-image + JSZip export with size verification
src/lib/demo/content.ts      Demonstration content and default static-page copy
src/proxy.ts           Session refresh + early redirect for /admin (Next 16 name for middleware)
supabase/migrations/   SQL migrations (source of truth for the schema)
supabase/setup.sql     Generated bundle of all migrations (npm run db:bundle)
scripts/db-check.mjs   Runs migrations in embedded Postgres and tests the security rules
scripts/local-supabase.mjs, dev-local.mjs   Local stand-in for Supabase (development only)
docs/SCHEMA.md         Database documentation
```

## Commands

```
npm run dev          Next.js against the Supabase project in .env.local
npm run dev:local    Next.js + local Supabase stand-in + local email outbox (no accounts needed)
npm run build        Production build
npm run lint         ESLint
npm run typecheck    Generate route types and run tsc
npm run db:check     Apply migrations to embedded Postgres and run 86 security/workflow checks
npm run db:bundle    Regenerate supabase/setup.sql from the migrations
npm run snapshot     Save the live homepage as one dated, self-contained HTML file in the project root
```

Before finishing any change: `npm run lint`, `npm run typecheck`, `npm run build`.
After any change to `supabase/migrations`: `npm run db:check` and `npm run db:bundle`.

## Brand guidelines

Modern, credible, independent digital publication: editorial, minimal,
confident. Predominantly white and neutral with strong typography.

- Colours (tokens in `globals.css`): ink `#171717`, paper `#FFFFFF`, mist
  `#F4F4F4`, stone `#777777` (large or decorative text only), slate `#5C5C5C`
  (small grey text; passes WCAG AA), rule `#E3E3E3`, brand red `#C3262E`.
- Red is an accent for kickers, key links and calls to action. Never large red
  surfaces on the public site.
- Type: Newsreader (serif) for headlines, Inter for interface and body.
- Square corners, hairline rules, a heavy top rule on section headings.
- Avoid: gradients, heavy shadows, rounded card stacks, decorative icons,
  stock photos, anything that looks like a template or a course platform.
- Articles with no image get a generated cover (`ArticleCover.tsx`), one
  pattern per content type.

## Editorial principles (also enforced in the AI prompts)

- Original summaries, analysis and takeaways. Never copy another publication's
  article. Always name and link the original source.
- Do not invent facts, figures, earnings or quotations. Do not exaggerate.
- Separate verified information from analysis.
- Concise, clear, useful. British spelling. No clickbait.
- AI assists; people publish. AI output is only ever a suggestion inside a
  draft. It works only from source material the editor supplies; if a source
  cannot be read, the assistant says so and stops.
- Demonstration content is labelled "Demo", is `noindex`, and is excluded from
  the sitemap. Remove it before launch (Settings → Demonstration content).

## Development conventions

- **Authorisation is layered.** `src/proxy.ts` (early redirect) → `requireStaff`
  / `assertAdmin` in every page and server action → Row Level Security and
  workflow triggers in Postgres. Never rely on hidden buttons. New tables need
  RLS policies and a case in `scripts/db-check.mjs`.
- **Roles.** `admin`: approve, publish, send, export subscribers, settings.
  `editor`: write, edit drafts, submit for approval.
- **Nothing is published without a recorded approval.** Enforced by DB
  constraints (`articles_published_needs_approval`,
  `newsletter_editions_sent_needs_approval`) and triggers.
- **No service-role key.** The app only uses the publishable key plus the
  signed-in user's session. Public writes go through `SECURITY DEFINER`
  functions (`subscribe_newsletter`, `unsubscribe_newsletter`).
- **Secrets** live in environment variables only (`.env.example` lists them).
  Never hardcode keys; never import server-only modules into client components.
- **Public data** is read through `src/lib/data/public.ts` with `"use cache"`
  and cache tags. After a mutation that affects the public site, call
  `updateTag(CACHE_TAGS.x)` in the server action.
- **Admin data** is always request-time: `createServerSupabase()` awaits
  `connection()`. Every admin page folder has a `loading.tsx`.
- **Forms that edit data** are wrapped in `<FreshOnNavigate>` so Next.js state
  preservation never shows a stale form.
- **Vocabulary changes** (content types, statuses, regions) must be made in
  `src/lib/constants.ts` and in a new migration together.
- **Migrations are append-only.** Add a new file; never edit an applied one.
- **Carousel slides** use `font-serif` / `font-sans` classes and px inline
  styles. Do not put `fontFamily: var(...)` inline: the exporter then cannot
  embed the web fonts and PNGs fall back to system fonts.
- Server actions return `ActionResult` and are wrapped in `runAction()` so
  errors reach the form as readable messages.
- Validate all input on the server with zod, even when the form also validates.

## Deployment

GitHub → Vercel. Set the environment variables from `.env.example` in Vercel.
Run `supabase/setup.sql` once in a new Supabase project. Full steps are in
`README.md`. Do not claim a deployment succeeded without checking the live URL.

- Repository: https://github.com/talhaahad313/pakistan-creator-economy (private, branch `main`)
- Vercel project: `talha-ahad/pakistan-creator-economy`, connected to the
  repository, so every push to `main` deploys to production.
- Production: https://pakistan-creator-economy.vercel.app (first deployed
  30 November 2026).

### Portal HTML file for the owner

The owner wants a shareable HTML file named **Pakistan Creator Economy Portal**
with the date in the name, saved in the project root, each time an updated
version is sent. After deploying a change, run `npm run snapshot`: it writes
`Pakistan Creator Economy Portal - <D Mon YYYY>.html` (homepage, styles and
fonts embedded, links pointing to the live site). These files are git-ignored.
Keep older dated files. A second snapshot on the same day is saved with
"(2)" after the date, so nothing is overwritten.

## Important limitations (current state)

- **Production has no database yet.** No Supabase variables are set in Vercel,
  so the live site shows demonstration content with a "Preview mode" banner
  and `/admin` shows the "Connect the database" screen.
- Verified locally against a stand-in for Supabase (real Postgres engine, real
  migrations and RLS, but a simplified API/auth layer). A first run against a
  real Supabase project is still required.
- Resend and Anthropic integrations are implemented but have not been run
  with live keys.
- Newsletter sending is manual ("Send final edition"). `scheduled_at` exists in
  the schema but there is no scheduler yet.
- Sending runs inside one server action (batches of 100, about 2 requests per
  second). Fine for a few thousand subscribers; move to a queue beyond that.
- No bounce/complaint handling yet (needs Resend webhooks).
- Subscribe form has a honeypot but no rate limiting or double opt-in.
- Unknown article URLs render the not-found page with `noindex` but HTTP 200
  (a consequence of streaming). Unknown top-level paths return 404.
- Instagram publishing is manual by design.
- The source library is manual; RSS fields are stored but nothing polls them.

## Future roadmap (do not build until asked)

- **Phase 2:** automated RSS monitoring, advanced AI research assistant,
  creator tracker, newsletter personalisation, automated social workflows.
- **Phase 3:** creator directory and profiles, brand and creator opportunity
  board, jobs and collaborations, talent discovery.
- **Phase 4:** courses and workshops, research reports, events and awards,
  brand and agency intelligence, community features.

The schema already leaves room for Phase 2 (`sources.rss_url`,
`sources.last_checked_at`, article status `inbox`, `discovered_at`).
