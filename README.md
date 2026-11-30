# Pakistan Creator Economy

A Pakistan-first publication about the creator economy: a public website
(News, Interviews, Case Studies, Guides, Newsletter), a newsletter system and an Instagram carousel
tool, all managed from a private dashboard at `/admin`.

Built with Next.js 16, TypeScript, Tailwind CSS, Supabase, Resend and the
Anthropic API. Deployed with GitHub and Vercel.

- Project conventions and decisions: [CLAUDE.md](CLAUDE.md)
- Database tables and rules: [docs/SCHEMA.md](docs/SCHEMA.md)

---

## 1. Try it on your computer (no accounts needed)

```bash
npm install
```

```bash
npm run dev:local
```

Open http://localhost:3000 for the public site and http://localhost:3000/admin
for the dashboard.

`dev:local` starts a local stand-in for Supabase, so everything works
immediately: logins, the database, image uploads and a local email outbox.

- **Test logins** are generated on first run and saved in
  `.local-supabase/credentials.json` (an admin and an editor).
- **Emails** are not really sent. They are written to `.local-supabase/outbox/`
  as HTML files you can open in a browser.
- **Reset** everything by deleting the `.local-supabase` folder.
- To see sample stories, sign in as the admin and go to
  **Settings → Demonstration content → Load demonstration content**.

This mode is for development only and refuses to start in production.

## 2. Connect the real services

### 2.1 Supabase (required)

1. Create a project at https://supabase.com (the free plan is enough to start).
2. In the project, open **SQL Editor → New query**, paste the whole of
   [`supabase/setup.sql`](supabase/setup.sql) and press **Run**. This creates
   every table, security rule and the image bucket.
3. Open **Authentication → Users → Add user**. Enter your email and a strong
   password, and tick "Auto confirm user".
4. Back in the SQL Editor, give that user admin access (replace the email):

   ```sql
   insert into public.admin_users (id, email, role)
   select id, email, 'admin' from auth.users where email = 'you@example.com';
   ```

5. Open **Authentication → Sign In / Providers** and turn **off** "Allow new
   users to sign up". Staff accounts are created by you, not by visitors.
6. Open **Project Settings → API** (or the **Connect** button) and copy the
   **Project URL** and the **publishable key**.

### 2.2 Environment variables

Copy `.env.example` to `.env.local` and fill in the two Supabase values:

```bash
cp .env.example .env.local
```

Then run the app against your real project:

```bash
npm run dev
```

| Variable | Required | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable (anon) key |
| `NEXT_PUBLIC_SITE_URL` | In production | Your public address, e.g. `https://www.yourdomain.com` |
| `RESEND_API_KEY` | For sending | Resend API key |
| `NEWSLETTER_FROM_EMAIL` | For sending | e.g. `Pakistan Creator Economy <newsletter@yourdomain.com>` |
| `NEWSLETTER_REPLY_TO` | No | Address for replies |
| `AI_API_KEY` | For AI features | Anthropic API key |
| `AI_PROVIDER` | No | `anthropic` (default) |
| `AI_MODEL` | No | Defaults to `claude-opus-5-5` |

The app never needs Supabase's secret / service-role key.

### 2.3 Resend (to send newsletters)

1. Create an account at https://resend.com.
2. **Domains → Add domain**, then add the DNS records it shows you at your
   domain registrar and wait for "Verified".
3. **API Keys → Create API key** (sending access is enough).
4. Set `RESEND_API_KEY` and `NEWSLETTER_FROM_EMAIL` (using the verified domain).

Until this is done you can still write, preview and approve newsletters. The
send buttons explain that sending is unavailable.

### 2.4 Anthropic (for the AI assistant)

1. Create an API key at https://platform.claude.com.
2. Set `AI_API_KEY`.

Until this is done the AI buttons are disabled and everything else works.
Carousels can still be built from an article's own text without AI.

## 3. GitHub

The code lives in a private repository:
https://github.com/talhaahad313/pakistan-creator-economy

Publish changes with:

```bash
git add -A
```

```bash
git commit -m "Describe what changed"
```

```bash
git push
```

Never commit `.env.local`. It is already git-ignored, along with
`.local-supabase/`.

## 4. Vercel

The site is deployed at https://pakistan-creator-economy.vercel.app from the
Vercel project `pakistan-creator-economy`, which is connected to the GitHub
repository.

1. To connect the database, open the project in Vercel → **Settings →
   Environment Variables** and add the values from section 2.2 (at least the
   two Supabase variables), for the Production environment.
2. Redeploy (Deployments → ⋯ → Redeploy). Until then the live site runs in
   preview mode with demonstration content and the dashboard is unavailable.
3. To get a dated HTML copy of the homepage for sharing, run
   `npm run snapshot`.
4. **Domain:** Project → **Settings → Domains → Add**, enter your domain and
   add the DNS records Vercel shows. Then set `NEXT_PUBLIC_SITE_URL` to
   `https://your-domain` and redeploy (Deployments → ⋯ → Redeploy).
5. In Supabase, open **Authentication → URL Configuration** and set **Site
   URL** to your domain.

Every `git push` to the main branch deploys automatically.

### Check the production deployment

- [ ] The homepage loads and shows no "Preview mode" banner.
- [ ] `/admin` redirects to the login page; you can sign in.
- [ ] Create a draft article, publish it, and see it on its section page (for example `/news`).
- [ ] Subscribe with your own email on `/newsletter`; it appears under
      Subscribers.
- [ ] Send yourself a test newsletter; the unsubscribe link works.
- [ ] Build a carousel and download the ZIP; images are 1080 × 1350.
- [ ] `/sitemap.xml` and `/robots.txt` show your real domain.
- [ ] Settings → Integrations shows everything "Ready".
- [ ] Demonstration content has been removed (Settings).

## 5. Using the dashboard

Roles: an **admin** approves, publishes, sends and manages settings. An
**editor** writes, edits drafts and submits for approval. Nothing reaches the
public site, an inbox or Instagram without an admin's approval.

### Create and publish an article

1. **Articles → New article.**
2. Write the headline, short description and body (Markdown, with a toolbar
   and a Preview tab). Add key takeaways and "Why it matters for Pakistani
   creators".
3. Under **Source attribution**, name and link the original source.
4. Choose the content type, topic, region and creator type. The content type
   decides the section: News and research appear under **News**, interview
   breakdowns under **Interviews**, case studies under **Case Studies**,
   practical guides and industry insights under **Guides**.
5. Upload a featured image (optional; a generated cover is used otherwise).
6. **Save draft**, then **Submit for approval**.
7. An admin opens it, uses **Preview**, then **Approve** or **Reject** (with a
   note), and finally **Publish now**. To schedule, set a future **Publish date
   and time** first; it appears on the site automatically at that time.
8. **Unpublish** takes it off the site and returns it to drafts.

Optional **AI assistant** (right-hand panel): paste the source text or
transcript (or fetch it from the source link), then **Analyse source** for
headline ideas, a summary, takeaways and suggested classification, or **Draft**
for a first draft. Apply only what you want, and check every fact against the
source: the assistant lists what needs verifying.

Use **Quick add to Inbox** on the Articles page to capture a lead for later.

### Prepare and send a newsletter

1. **Newsletter → New edition** under The Creator Brief or The Creator Economy
   Weekly.
2. Set the subject line and preview text, and write an introduction if wanted.
3. **Add a published article** to pull in its headline, summary, "why it
   matters" and source, or add blank stories and custom sections. Edit any
   text, and reorder with the arrows.
4. Watch the **Email preview** on the right (desktop and mobile).
5. **Save draft**, then an admin presses **Save and approve**.
6. **Send test** to your own inbox and check it.
7. **Send final edition.** The status panel shows recipients, delivered and
   failed. If something fails part-way, **Resume sending** continues without
   emailing anyone twice.

Sent editions appear in the public archive on `/newsletter`. Every email has an
unsubscribe link, and mail apps' built-in unsubscribe buttons work too.

### Generate an Instagram carousel

1. **Instagram Carousels → New carousel** (or **Make a carousel** from an
   approved article).
2. Choose the article, a template and the number of slides.
3. **Generate outline with AI**, or **Build from the article's text** (no AI).
4. Edit each slide: type, background, headline and body. Add, duplicate, remove
   and reorder slides. The phone-style preview shows the result.
5. Edit the caption and hashtags; use the **Copy** buttons.
6. **Save draft**; an admin presses **Save and approve**.
7. **Download all slides (ZIP)**. Every image is 1080 × 1350 px (4:5) and is
   checked before download. Post them to Instagram by hand.

### Other sections

- **Sources:** the library of publications and channels you follow, with
  priority, reliability notes and an optional RSS link (stored for later).
- **Subscribers:** search, filter, unsubscribe, delete on request, and export
  to CSV (admins only).
- **Settings:** integration status, contact email and social links, topics,
  the About / Contact / Editorial Policy / Privacy pages, the team, and
  demonstration content.

To add a team member: create their login in Supabase (Authentication → Users →
Add user), then add the same email under **Settings → Team**.

## 6. For developers

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm run build
```

```bash
npm run db:check
```

`db:check` applies the migrations to an embedded Postgres and runs 86 checks
on the security rules and workflows (who can read, write, approve and publish).

Database changes go in a **new** file in `supabase/migrations/`, followed by:

```bash
npm run db:bundle
```

Apply the new migration to your Supabase project by pasting that one file into
the SQL Editor.

See [CLAUDE.md](CLAUDE.md) for conventions, known limitations and the roadmap.
