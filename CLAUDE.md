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

1. **Website** with four content categories, each a named destination: News,
   Interviews, Case Studies, Guides. They are defined once in `SECTIONS` in
   `src/lib/constants.ts`; each groups one or more content types. The
   newsletter is not a fifth category: it delivers all four, so it is the
   Subscribe button, not a tab. Readers can also filter by who a story is for
   (YouTube, Podcasts, Short-form ...): `/for/<slug>` is the homepage for one
   audience, and section pages take `?for=` and `?region=`. Do not add tabs
   for future products.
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
src/app/(site)/        Public site: home, for/[creator], news, interviews, case-studies, guides, newsletter, articles/[slug], static pages, unsubscribe
src/app/admin/         Dashboard. login/ is public; (panel)/ requires staff
src/app/admin/(panel)/<section>/actions.ts   Server actions for that section
src/app/api/unsubscribe/   One-click unsubscribe endpoint for mail apps
src/app/actions/       Public server actions (subscribe, unsubscribe)
src/components/site/   Public components (HomeView.tsx is the tile homepage, SectionPage.tsx the shared section layout; cards, covers, filters, forms)
src/components/admin/  Dashboard components (editors, UI kit)
src/components/carousel/Slide.tsx   The 1080x1350 slide used for preview AND export
src/components/carousel/SlideArt.tsx   Stickers, icons, shapes and cover illustrations drawn for slides
src/lib/constants.ts   Editorial vocabulary: content types, statuses, regions, templates
src/lib/data/public.ts Cached public read layer ("use cache" + tags)
src/lib/auth.ts        requireStaff / requireAdmin / assertStaff / assertAdmin
src/lib/supabase/      public (cookie-less), server (session) and browser clients
src/lib/ai/            provider.ts (interface), anthropic.ts, tasks.ts (prompts), source.ts (safe fetch)
src/lib/email/         render.ts (HTML + text email), send.ts (Resend)
src/lib/carousel/export.ts   html-to-image + JSZip export with size verification
content/carousels/     Carousels written as JSON, one file each (rendered by npm run carousels)
src/lib/demo/content.ts      Demonstration content and default static-page copy
src/lib/content/             Real, sourced pieces kept in files until there is a database: stories.ts (the list of everything, and the first stories), people/ (one file per person), news.ts, guides.ts, helpers.ts, redirects.json (old guide addresses)
research/dossiers/     One fact sheet per person or company, written before the story (every fact with the URL of a page that was opened)
src/proxy.ts           Session refresh + early redirect for /admin (Next 16 name for middleware)
supabase/migrations/   SQL migrations (source of truth for the schema)
supabase/setup.sql     Generated bundle of all migrations (npm run db:bundle)
scripts/db-check.mjs   Runs migrations in embedded Postgres and tests the security rules
scripts/carousel-export.mjs  Renders content/carousels to PNGs and looping MP4s with headless Chrome, using Slide.tsx
scripts/carousel-video.swift Mac video encoder used by the export when ffmpeg is not installed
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
npm run carousels    Render content/carousels/*.json to 1080x1350 PNGs, looping MP4s and caption.txt in "Instagram Carousels/"
```

Before finishing any change: `npm run lint`, `npm run typecheck`, `npm run build`.
After any change to `supabase/migrations`: `npm run db:check` and `npm run db:bundle`.

## Brand guidelines

The look is called "Signal" (chosen by the owner on 30 November 2026 from six
options, for readers aged 16 to 30; it replaced the earlier white, serif and
red editorial look). It should feel like a well-made app: useful within ten
seconds on a phone, and finished even when a story has no photo.

- Colours (tokens in `globals.css`): canvas `#F1F0EA` (public page
  background), paper `#FFFFFF` (tiles), ink `#101410`, forest `#0C3B2A`, lime
  `#C8F03C`, brand green `#0E7A43` (accent text and links; passes WCAG AA on
  white), slate `#4A4F49` (muted text), mist `#E9E7DE`, rule `#DCDAD0`.
- Lime is a surface or a highlight behind ink text. Never lime text on white.
- Type: Bricolage Grotesque (`font-display`, weight 800, tight tracking; use
  the `.display` class) for headlines, Inter for interface and body.
- Shapes: tiles with `rounded-3xl`, pills for buttons and filters (`.btn`,
  `.btn-primary`, `.btn-outline`), labels with a dot (`.tile-label`). No
  hairline-rule layouts, no drop shadows on tiles.
- Homepage (`HomeView.tsx`): headline, audience filter, then tiles: top story
  (forest), "Today in 60 seconds" (white), one case study (lime), one
  interview (white), one guide (ink), newsletter sign-up, then "More to read".
  Tiles rearrange themselves when something is missing.
- Phones get a dark tab bar fixed to the bottom of the screen (Home and the
  four sections). No hamburger menu.
- Articles with no image get a generated cover (`ArticleCover.tsx`), one
  pattern per content type, in one of three tones (forest, sand, lime).
- Avoid: gradients, stock photos, more than two filter rows, anything that
  needs a photo to look finished.
- The same palette is used in carousel slides (`Slide.tsx`), the email
  template (`render.ts`), the icon and the social sharing image.

### Style preview (temporary, remove before launch)

On 30 November 2026 the owner chose style 6 ("Signal", the real site) as the
one to fill with content "for now". The other nine stay on the live site for
comparison until the owner says to remove them. A dark bar at the top
of every public page (`StyleSwitcher.tsx`, driven by `STYLE_OPTIONS` in
`constants.ts`) switches between them. Style 6 ("Signal") is the real site.
Styles 1 to 5 are static homepage previews at `/style/<n>` (sample markup in
`src/app/style/mocks.ts`; their links do nothing). Styles 7 to 10 are working
pages (`festival.tsx` for 7 to 9, `brief.tsx` for 10, routed through
`working.tsx`): `/style/<n>`, `/style/<n>/<section>`
and `/style/<n>/articles/<slug>` read the same stories as the real site, so
the owner can click through and read; their Subscribe links go to the real
newsletter page. All preview styling is in `src/app/style/mocks.css`, and
every `/style` page is `noindex`. Style 7
("Festival") reuses the owner's own TCM Media Festival 2026 identity, with
the TCM name replaced by Pakistan Creator Economy: sunburst of 36 tapered
rays, Festival Red `#B00F1B`, Ink `#141212`, Marigold `#F09A10`, Paper
`#F4ECDC`, Anton for display, Barlow Condensed Bold (tracked 8%) for labels,
Barlow for body, square icon tiles with a 45 degree hairline texture. Styles 8 and
9 are toned-down versions of 7 made at the owner's request (30 November
2026): they liked the red and the paper, and did not like the rays around
"PCE", the textures and see-through shapes, or the strong marigold. 8 uses
no yellow (warm sand `#E5D9C1`); 9 uses a soft butter yellow `#F6D878`. Both
use a plain red disc as the logo and clearer pictogram icons. Style 10 ("Smart
brief") is an original design in the spirit of Axios, asked for by the owner:
one quiet column of short story cards on white, each giving the news, "Why it
matters" and the key points, with one colour per section. Once the owner picks:
build the chosen look properly if it is not 6, then delete `src/app/style`,
`StyleSwitcher.tsx`, `STYLE_OPTIONS`, the switcher in `(site)/layout.tsx` and
the two `/style` redirects in `next.config.ts`.

## Editorial principles (also enforced in the AI prompts)

- Original summaries, analysis and takeaways. Never copy another publication's
  article. Always name and link the original source.
- Do not invent facts, figures, earnings or quotations. Do not exaggerate.
- Separate verified information from analysis.
- Concise, clear, useful. British spelling. No clickbait.
- Voice (asked for by the owner, 30 November 2026): very human and easy to
  understand. Talk to the reader as "you". Short sentences, everyday words,
  jargon explained the first time it appears. Readers are 16 to 30.
- House voice: the Colin and Samir style, chosen by the owner on 1 December
  2026 after comparing three versions of one article. "We" for the
  publication, "you" for the reader; conversational and curious; every piece
  carries a clear opinion under "Our take". Write in that style, in our own
  words: never copy their text, and never attribute anything to them.
- House formats, one per section, modelled on how their newsletter (The
  Publish Press) and their courses are built. Full notes are in
  `src/lib/demo/shared.ts`. The owner approved these four on 1 December 2026
  and all forty sample pieces in `src/lib/demo/articles/` now follow them.
  - News: plain headline naming who did what / what happened / By the
    numbers / Our take / Your move.
  - Interview: "Q&A: ..." headline / short introduction / bold questions with
    the guest's own answers / Our take / Steal this. Real Q&As use only the
    guest's actual words; the sample Q&As carry a line saying their answers
    are sample text.
  - Case study: hook question / The move / The part nobody tells you / The
    scoreboard / The business model / Our take / Run the play.
  - Guide: The promise / This is for you if / By the end you will have / a
    named framework in numbered steps with a short exercise each / a
    worksheet to fill in / Questions we get / Our take.
- AI assists; people publish. AI output is only ever a suggestion inside a
  draft. It works only from source material the editor supplies; if a source
  cannot be read, the assistant says so and stops.
- Demonstration content is labelled "Demo", is `noindex`, and is excluded from
  the sitemap. Remove it before launch (Settings → Demonstration content).
  Since 1 December 2026 the public lists show real pieces only. The 30
  sample news, interviews and case studies (`src/lib/demo/articles/`) and
  the voice trials still open by direct link, labelled "Demo", but appear in
  no list. They describe unnamed, illustrative people and events and must
  never be presented as real.
- Owner's decision, 30 November 2026: for now, content is added without the
  owner approving each piece, and they will approve the style, design and
  formats as a whole before real publishing starts. Nothing has been built
  for this yet. The database still requires a recorded approval to publish,
  so when scheduled publishing is built, decide with the owner how that
  approval is recorded. Skipping approval never relaxes the rules above: no
  invented facts, figures or quotations, and every source named and linked.
- Real stories (first added 1 December 2026, about Raj Shamani and Colin and
  Samir; MrBeast, Johnny Harris, Ali Abdaal and ten news stories followed the
  same day) live in `src/lib/content/` until there is a database. How
  they are made, and must keep being made:
  - Research first: a fact sheet in which every fact carries the URL of a page
    that was actually opened. Then a second, independent check of the claims
    against those pages before publishing. That check caught real errors the
    first time (who said what, "in the hole" versus "in debt"), so never skip
    it.
  - Say whose claim a figure is ("the show says", "by his account"), give the
    date of every number, and say so when sources disagree.
  - Paraphrase what people said. No quotation marks unless the words were
    checked against the recording; transcripts found online contain errors.
  - Each story opens with a "Who is ..." box (a Markdown blockquote: three
    lines and links to the person's own channels), embeds the source video (a
    YouTube link on its own line becomes a player) and ends with a linked
    "Sources" list.
  - Images: the source video's own preview image, credited to the channel.
    No other photos of people without permission.
  - The generated cover art appears on cards only. An article header shows a
    picture only when the story has a real one.
  - Interviews we did not conduct are written as breakdowns ("What he said"),
    not as Q&As.
  - Until launch every article is `noindex`, so stories still under review
    stay out of search.
  - News follows the news format and ends with "Sources". A news story with
    no source video has no header picture. Where the reader may not know the
    organisation or the term, the same lime box explains it ("What is the
    PTA?", "What is a Content ID claim?").
  - The ten guides are real pieces too (`guides.ts`, promoted from samples on
    1 December 2026). Every claim in them about a platform, a law or a market
    was checked against a page that was opened, and each ends with "Sources
    and further reading" and links to related stories. Anything that changes
    often (programme thresholds, revenue shares, free-plan limits) carries
    the date it was checked.
  - "Why it matters for Pakistani creators" must not state an unsourced fact
    about Pakistan ("most creators here...", "brands in Pakistan mostly...").
    Speak to the reader ("If you...") or give the source.
  - Depth (asked for by the owner on 2 December 2026, when approving nine
    Pakistani and regional creators): go through, in detail, everything
    published about the person or company (articles, profiles, and the
    podcasts and interviews they have given) so nothing useful is missed. A
    story rests on wide research, not on one source video, and the piece is
    long: the money in date order, what was said grouped under plain
    headings, the mistakes, the numbers. The fact sheet is saved in
    `research/dossiers/<slug>.md` and kept.
  - Figures that automatic captions garble are left out, and the file's
    header comment says which and where to find them. The second check reads
    "Our take" too: it may hold opinions, not new facts.
  - Run at most three researchers at a time. Nine at once used up the usage
    limit before any finished. Research files go in the project, never in a
    temporary folder (one was cleared overnight).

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
- **Carousel slides** use `font-display` / `font-sans` classes and px inline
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

### Carousel look and writing conventions

Slides are the Signal palette turned up for readers aged about 15 to 20
(asked for by the owner on 30 November 2026): very large Bricolage 800
headlines, lime highlighter marks, stickers, tape, rounded tiles and small
drawn illustrations instead of photos. `Slide.tsx` understands three writing
conventions, in the dashboard and in the JSON files alike:

- `*words*` in a headline or body puts a highlighter mark behind them (keep
  marks short: a mark never wraps).
- A point headline starting `1. ` shows the number as a sticker.
- Body lines starting `+ `, `- ` or `x ` become pills with a tick, an arrow or
  a cross.

A slide may also name an `art`: a cover illustration (`rate-card`, `email`,
`five-ways`, `cpm-rpm`) or an icon for its sticker. `art` exists only in the
JSON files; the database has no column for it, so dashboard slides get the
default sticker for their type.

### Carousels made outside the dashboard

Until production has a database, carousels are written as JSON files in
`content/carousels/` and rendered with `npm run carousels` (optionally
`-- <filter>`, `-- --footer=@handle`, `-- --no-video`). The script compiles
the real `Slide.tsx`, so the PNGs match a dashboard export. It fails if text
does not fit a slide, if the brand fonts did not load, or if a PNG is not
1080 x 1350. Output goes to `Instagram Carousels/` (git-ignored): one folder
per carousel with `slide-01.png`, `slide-01.mp4` ... and `caption.txt`.

The MP4s are six-second loops of the same slides. Motion is CSS in the export
script, attached to the `data-a` attributes in the slide markup (which do
nothing in the dashboard). Rule: everything is visible from the first frame
and every motion returns to where it started, so a video loops without a jump
and its first frame is a finished slide. Frames are encoded with ffmpeg if
installed, otherwise with the Mac's own encoder.

Only make carousels from material that is safe to post: the demonstration
news, interviews and case studies are invented and must never be posted.

## Important limitations (current state)

- **Production has no database yet.** No Supabase variables are set in Vercel,
  so the live site shows the real pieces kept in `src/lib/content/` with a
  "Preview mode" banner, and `/admin` shows the "Connect the database" screen.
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
- Unknown article URLs and unknown `/for/<audience>` URLs render the not-found
  page with `noindex` but HTTP 200 (a consequence of streaming). Unknown
  top-level paths return 404.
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
