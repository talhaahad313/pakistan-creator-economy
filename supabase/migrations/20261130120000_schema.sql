-- ============================================================================
-- Pakistan Creator Economy — 1/5: tables, constraints and indexes
-- ----------------------------------------------------------------------------
-- Allowed values (content types, statuses, geographies...) mirror
-- src/lib/constants.ts. Change them in both places, in a NEW migration.
-- ============================================================================

-- Staff -----------------------------------------------------------------------
-- Authentication (passwords, sessions) lives in Supabase Auth (auth.users).
-- This table only records who is allowed into /admin and with which role.
create table public.admin_users (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null,
  full_name   text,
  role        text not null default 'editor' check (role in ('admin', 'editor')),
  created_at  timestamptz not null default now()
);
comment on table public.admin_users is
  'Authorised dashboard users. admin = approve, publish, send, manage. editor = draft and submit.';

-- Taxonomy --------------------------------------------------------------------
create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 80),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

create table public.tags (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 60),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at  timestamptz not null default now()
);

-- Source library ----------------------------------------------------------------
-- rss_url, status and last_checked_at are in place for Phase 2 RSS monitoring.
create table public.sources (
  id              uuid primary key default gen_random_uuid(),
  name            text not null check (char_length(name) between 1 and 160),
  website_url     text check (website_url is null or website_url ~* '^https?://'),
  rss_url         text check (rss_url is null or rss_url ~* '^https?://'),
  geography       text check (geography in ('global', 'pakistan', 'south_asia', 'southeast_asia', 'middle_east')),
  source_type     text not null default 'publication'
                  check (source_type in ('publication', 'newsletter', 'platform_blog', 'youtube_channel',
                                         'podcast', 'research', 'social', 'other')),
  topics          text[] not null default '{}',
  priority        text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  status          text not null default 'active' check (status in ('active', 'paused', 'archived')),
  notes           text,
  last_checked_at timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on column public.sources.notes is 'Reliability notes for editors. Never shown publicly.';

-- Articles ------------------------------------------------------------------------
create table public.articles (
  id                    uuid primary key default gen_random_uuid(),
  title                 text not null check (char_length(title) between 1 and 300),
  slug                  text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  excerpt               text check (excerpt is null or char_length(excerpt) <= 600),
  content               text,
  featured_image        text,
  featured_image_alt    text,
  featured_image_credit text,
  content_type          text not null default 'news'
                        check (content_type in ('news', 'interview_breakdown', 'case_study',
                                                'practical_guide', 'industry_insight', 'research_report')),
  category_id           uuid references public.categories (id) on delete set null,
  geography             text not null default 'global'
                        check (geography in ('global', 'pakistan', 'south_asia', 'southeast_asia', 'middle_east')),
  creator_type          text check (creator_type in ('youtube', 'podcast', 'short_form', 'educator',
                                                     'creator_business', 'brands_agencies')),
  status                text not null default 'draft'
                        check (status in ('inbox', 'draft', 'in_review', 'approved', 'published',
                                          'rejected', 'archived')),
  is_featured           boolean not null default false,
  why_it_matters        text,
  key_takeaways         text[] not null default '{}',
  -- Source attribution
  source_id             uuid references public.sources (id) on delete set null,
  source_name           text,
  source_url            text check (source_url is null or source_url ~* '^https?://'),
  source_author         text,
  original_published_at timestamptz,
  discovered_at         timestamptz default now(),
  -- Workflow
  published_at          timestamptz,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  created_by            uuid references auth.users (id) on delete set null,
  approved_by           uuid references auth.users (id) on delete set null,
  approved_at           timestamptz,
  ai_assisted           boolean not null default false,
  is_demo               boolean not null default false,
  -- Nothing reaches the public site without a recorded human approval.
  constraint articles_published_needs_approval
    check (status <> 'published' or (published_at is not null and approved_at is not null))
);
comment on column public.articles.published_at is
  'When status = published and this is in the future, the article is scheduled and appears automatically.';
comment on column public.articles.ai_assisted is
  'True when the AI assistant helped draft this article. AI output is never published without approval.';

create index articles_public_idx on public.articles (published_at desc) where status = 'published';
create index articles_status_idx on public.articles (status, updated_at desc);
create index articles_type_idx on public.articles (content_type, published_at desc);
create index articles_geography_idx on public.articles (geography, published_at desc);
create index articles_category_idx on public.articles (category_id);
create index articles_source_idx on public.articles (source_id);

create table public.article_tags (
  article_id uuid not null references public.articles (id) on delete cascade,
  tag_id     uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);
create index article_tags_tag_idx on public.article_tags (tag_id);

-- Internal editorial notes: rejection reasons, facts to verify. Staff only.
create table public.article_notes (
  id           uuid primary key default gen_random_uuid(),
  article_id   uuid not null references public.articles (id) on delete cascade,
  author_id    uuid references auth.users (id) on delete set null,
  author_email text,
  kind         text not null default 'note' check (kind in ('note', 'rejection', 'verification')),
  body         text not null check (char_length(body) between 1 and 4000),
  created_at   timestamptz not null default now()
);
create index article_notes_article_idx on public.article_notes (article_id, created_at desc);

-- Newsletter ------------------------------------------------------------------------
create table public.newsletter_subscribers (
  id                uuid primary key default gen_random_uuid(),
  email             text not null check (email = lower(email) and char_length(email) <= 254
                                         and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status            text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  consent           boolean not null default false,
  consent_text      text,
  source            text,
  unsubscribe_token uuid not null default gen_random_uuid() unique,
  subscribed_at     timestamptz not null default now(),
  unsubscribed_at   timestamptz,
  created_at        timestamptz not null default now(),
  constraint newsletter_subscribers_email_key unique (email),
  -- An active subscription must carry recorded consent.
  constraint newsletter_subscribers_consent check (status <> 'subscribed' or consent)
);
create index newsletter_subscribers_status_idx on public.newsletter_subscribers (status, subscribed_at desc);

create table public.newsletter_editions (
  id               uuid primary key default gen_random_uuid(),
  title            text not null check (char_length(title) between 1 and 200),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  newsletter_type  text not null default 'creator_brief' check (newsletter_type in ('creator_brief', 'weekly')),
  subject          text,
  preview_text     text,
  introduction     text,
  -- Ordered array of blocks: see EditionBlock in src/lib/types.ts
  content          jsonb not null default '[]'::jsonb check (jsonb_typeof(content) = 'array'),
  status           text not null default 'draft' check (status in ('draft', 'approved', 'sending', 'sent', 'failed')),
  scheduled_at     timestamptz,
  sent_at          timestamptz,
  approved_by      uuid references auth.users (id) on delete set null,
  approved_at      timestamptz,
  recipients_count integer not null default 0,
  delivered_count  integer not null default 0,
  failed_count     integer not null default 0,
  send_error       text,
  created_by       uuid references auth.users (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  is_demo          boolean not null default false,
  constraint newsletter_editions_sent_needs_approval
    check (status not in ('sending', 'sent') or approved_at is not null)
);
create index newsletter_editions_status_idx on public.newsletter_editions (status, created_at desc);
create index newsletter_editions_sent_idx on public.newsletter_editions (sent_at desc) where status = 'sent';

-- One row per recipient per edition. The unique key makes sending resumable:
-- a retry after a failure never emails the same person twice.
create table public.newsletter_deliveries (
  id            uuid primary key default gen_random_uuid(),
  edition_id    uuid not null references public.newsletter_editions (id) on delete cascade,
  subscriber_id uuid not null references public.newsletter_subscribers (id) on delete cascade,
  status        text not null check (status in ('sent', 'failed')),
  provider_id   text,
  error         text,
  created_at    timestamptz not null default now(),
  unique (edition_id, subscriber_id)
);
create index newsletter_deliveries_subscriber_idx on public.newsletter_deliveries (subscriber_id);

-- Instagram carousels -----------------------------------------------------------------
create table public.carousel_projects (
  id          uuid primary key default gen_random_uuid(),
  article_id  uuid references public.articles (id) on delete set null,
  title       text not null check (char_length(title) between 1 and 200),
  template    text not null default 'key_takeaways'
              check (template in ('breaking_news', 'key_takeaways', 'interview_breakdown',
                                  'case_study', 'practical_guide', 'stats_research')),
  caption     text not null default '',
  hashtags    text not null default '',
  status      text not null default 'draft' check (status in ('draft', 'approved')),
  slide_count integer not null default 0,
  approved_by uuid references auth.users (id) on delete set null,
  approved_at timestamptz,
  ai_assisted boolean not null default false,
  created_by  uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index carousel_projects_article_idx on public.carousel_projects (article_id);
create index carousel_projects_status_idx on public.carousel_projects (status, updated_at desc);

create table public.carousel_slides (
  id               uuid primary key default gen_random_uuid(),
  carousel_id      uuid not null references public.carousel_projects (id) on delete cascade,
  slide_number     integer not null check (slide_number >= 1),
  slide_type       text not null default 'point'
                   check (slide_type in ('cover', 'context', 'point', 'stat', 'quote', 'pakistan', 'cta')),
  headline         text not null default '',
  body             text not null default '',
  background_style text not null default 'light' check (background_style in ('light', 'mist', 'dark', 'brand')),
  image_url        text,
  unique (carousel_id, slide_number)
);

-- Activity log (dashboard "recent editorial activity") --------------------------------
create table public.activity_log (
  id           uuid primary key default gen_random_uuid(),
  actor_id     uuid references auth.users (id) on delete set null,
  actor_email  text,
  action       text not null,
  entity_type  text not null,
  entity_id    uuid,
  entity_title text,
  created_at   timestamptz not null default now()
);
create index activity_log_created_idx on public.activity_log (created_at desc);

-- Site settings (single row) and editable static pages ---------------------------------
create table public.site_settings (
  id            integer primary key default 1 check (id = 1),
  contact_email text,
  instagram_url text check (instagram_url is null or instagram_url ~* '^https?://'),
  youtube_url   text check (youtube_url is null or youtube_url ~* '^https?://'),
  linkedin_url  text check (linkedin_url is null or linkedin_url ~* '^https?://'),
  x_url         text check (x_url is null or x_url ~* '^https?://'),
  tiktok_url    text check (tiktok_url is null or tiktok_url ~* '^https?://'),
  updated_at    timestamptz not null default now()
);

create table public.pages (
  slug       text primary key check (slug in ('about', 'contact', 'editorial-policy', 'privacy')),
  title      text not null check (char_length(title) between 1 and 120),
  content    text not null default '',
  updated_at timestamptz not null default now()
);
