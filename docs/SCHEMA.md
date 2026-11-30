# Database schema

Supabase PostgreSQL. The source of truth is `supabase/migrations/`; this page
explains it. `supabase/setup.sql` is a generated bundle of every migration for
setting up a new project in one paste.

| Migration | Contents |
| --- | --- |
| `…120000_schema.sql` | Tables, constraints, indexes |
| `…120100_security.sql` | Role helpers, workflow triggers, Row Level Security, grants |
| `…120200_functions.sql` | API functions (subscribe, unsubscribe, team, carousel slides) |
| `…120300_storage.sql` | `media` image bucket and its policies |
| `…120400_seed.sql` | Topic list and the single settings row |

## Who can do what

| Caller | How it is identified | Access |
| --- | --- | --- |
| Visitor (`anon`) | No session | Read published articles, topics, tags, sent newsletter editions, site settings, static pages. Call `subscribe_newsletter` / `unsubscribe_newsletter`. Nothing else. |
| Signed-in non-staff | Session, no `admin_users` row | Same as a visitor. Being signed in grants nothing. |
| Editor | `admin_users.role = 'editor'` | Read everything editorial. Create and edit drafts, sources, carousels, editions. Submit for review. Cannot approve, publish, send, delete, or change approved/published items. |
| Admin | `admin_users.role = 'admin'` | Everything, including approval, publishing, sending, deleting, subscribers, settings and the team. |

Enforced by Row Level Security on every table plus triggers, so the rules hold
even if the application code has a bug. `npm run db:check` tests them.

## Tables

### `admin_users`
Who may use the dashboard. Passwords and sessions live in Supabase Auth
(`auth.users`); this table only grants access.

| Column | Notes |
| --- | --- |
| `id` | PK, FK → `auth.users(id)`, cascade delete |
| `email`, `full_name` | |
| `role` | `admin` or `editor` |

A trigger prevents removing or demoting the last admin.

### `categories` (topics) and `tags`
`id`, `name`, `slug` (unique, URL-safe), `description`, `sort_order`
(categories only). Public read; staff manage.

### `sources`
The research library. Staff only.

`name`, `website_url`, `rss_url` (for future monitoring), `geography`,
`source_type`, `topics text[]`, `priority` (high/medium/low), `status`
(active/paused/archived = monitoring status), `notes` (private reliability
notes), `last_checked_at` (future use).

### `articles`

| Column | Notes |
| --- | --- |
| `title`, `slug` (unique), `excerpt`, `content` (Markdown) | |
| `featured_image`, `featured_image_alt`, `featured_image_credit` | |
| `content_type` | `news`, `interview_breakdown`, `case_study`, `practical_guide`, `industry_insight`, `research_report` |
| `category_id` | FK → `categories`, set null on delete |
| `geography` | `global`, `pakistan`, `south_asia`, `southeast_asia`, `middle_east` |
| `creator_type` | `youtube`, `podcast`, `short_form`, `educator`, `creator_business`, `brands_agencies`, or null |
| `status` | `inbox`, `draft`, `in_review`, `approved`, `published`, `rejected`, `archived` |
| `is_featured` | Leads the homepage (most recent featured wins) |
| `why_it_matters`, `key_takeaways text[]` | |
| `source_id` (FK → `sources`), `source_name`, `source_url`, `source_author`, `original_published_at`, `discovered_at` | Source attribution |
| `published_at` | A future value with status `published` means "scheduled" |
| `created_by`, `approved_by`, `approved_at` | Stamped by trigger |
| `ai_assisted` | True if the AI assistant contributed |
| `is_demo` | Demonstration content flag |

Rules:
- Constraint `articles_published_needs_approval`: `published` requires
  `published_at` and `approved_at`.
- Trigger `articles_enforce_workflow`: only admins set `approved` /
  `published`; editors cannot change approved or published rows; approval is
  stamped and cleared automatically; `published_at` defaults to now.
- Public policy: `status = 'published' and published_at <= now()`.

### `article_tags`
Join table (`article_id`, `tag_id`), cascade delete.

### `article_notes`
Private editorial notes per article: `kind` (`note`, `rejection`,
`verification`), `body`, `author_email`. Staff only.

### `newsletter_subscribers`
Personal data. No public access at all.

`email` (unique, lower-case), `status` (`subscribed` / `unsubscribed`),
`consent`, `consent_text` (the wording shown at sign-up), `source`,
`unsubscribe_token` (unique UUID carried in every email), `subscribed_at`,
`unsubscribed_at`.

Constraint: an active subscription must have `consent = true`.

### `newsletter_editions`

`title`, `slug`, `newsletter_type` (`creator_brief` / `weekly`), `subject`,
`preview_text`, `introduction`, `content jsonb` (ordered blocks, see
`EditionBlock` in `src/lib/types.ts`), `status` (`draft`, `approved`,
`sending`, `sent`, `failed`), `scheduled_at` (unused for now), `sent_at`,
`approved_by`, `approved_at`, `recipients_count`, `delivered_count`,
`failed_count`, `send_error`, `is_demo`.

Constraint: `sending` / `sent` require an approval. Trigger: only admins move
an edition out of `draft`. Public policy: `status = 'sent'`.

### `newsletter_deliveries`
One row per subscriber per edition (`status` `sent` / `failed`, `provider_id`,
`error`). Unique on (`edition_id`, `subscriber_id`), which is what makes
"Resume sending" safe: nobody is emailed the same edition twice.

### `carousel_projects` and `carousel_slides`

Project: `article_id` (FK, set null), `title`, `template`, `caption`,
`hashtags`, `status` (`draft` / `approved`), `slide_count`, `approved_by`,
`approved_at`, `ai_assisted`.

Slide: `carousel_id` (FK, cascade), `slide_number` (unique per carousel),
`slide_type` (`cover`, `context`, `point`, `stat`, `quote`, `pakistan`, `cta`),
`headline`, `body`, `background_style` (`light`, `mist`, `dark`, `brand`),
`image_url`.

### `activity_log`
Append-only record of editorial actions for the dashboard. Staff can only
insert rows as themselves.

### `site_settings`
Single row (`id = 1`): `contact_email` and social links. Public read; admins
write.

### `pages`
Editable copy for `about`, `contact`, `editorial-policy`, `privacy`. If a page
has no row, the default text in `src/lib/demo/content.ts` is shown.

## Functions

| Function | Caller | Purpose |
| --- | --- | --- |
| `is_staff()`, `is_admin()` | Policies | Role checks |
| `subscribe_newsletter(email, consent_text, source)` | Anyone | Validates, de-duplicates, records consent. Returns `subscribed` / `already_subscribed` / `resubscribed` |
| `unsubscribe_newsletter(token)` | Anyone | Unsubscribes by private token |
| `resubscribe_newsletter(token)` | Anyone | "Subscribe again" on the unsubscribe page |
| `add_staff_member(email, role)` | Admin | Gives an existing Auth user dashboard access |
| `replace_carousel_slides(carousel_id, slides)` | Staff | Atomically replaces a carousel's slides |

## Storage

Bucket `media` (public, 5 MB limit, images only). Anyone can view a file by
its URL; only staff can upload, replace, list or delete.

## Room for later phases

- RSS monitoring: `sources.rss_url`, `sources.status`,
  `sources.last_checked_at`, article status `inbox`, `articles.discovered_at`.
- Scheduled sends: `newsletter_editions.scheduled_at`.
- Creator directory and later products should be new tables, each with RLS
  policies and checks in `scripts/db-check.mjs`.
