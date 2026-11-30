-- GENERATED FILE. Do not edit: change supabase/migrations and run "npm run db:bundle".
-- Paste this whole file into Supabase > SQL Editor > New query and press Run.
-- It is meant for a NEW project and should be run once.

begin;

-- >>> 20261130120000_schema.sql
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

-- >>> 20261130120100_security.sql
-- ============================================================================
-- Pakistan Creator Economy — 2/5: roles, workflow triggers, Row Level Security
-- ----------------------------------------------------------------------------
-- Three kinds of caller reach the database through the API:
--   anon          — visitors to the public site
--   authenticated — anyone signed in through Supabase Auth
--   staff         — an authenticated user with a row in admin_users
-- Being signed in is never enough: every private policy checks admin_users.
-- ============================================================================

-- Role helpers ------------------------------------------------------------------
-- SECURITY DEFINER so they can read admin_users from inside RLS policies
-- without recursing into admin_users' own policies.
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where id = (select auth.uid()));
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_staff() from public;
revoke all on function public.is_admin() from public;
grant execute on function public.is_staff() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Generic updated_at ---------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger sources_set_updated_at before update on public.sources
  for each row execute function public.set_updated_at();
create trigger carousel_projects_set_updated_at before update on public.carousel_projects
  for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();
create trigger pages_set_updated_at before update on public.pages
  for each row execute function public.set_updated_at();

-- Article workflow -------------------------------------------------------------------
-- Enforced in the database so it holds no matter which client writes:
--   * only an admin can move an article to approved or published
--   * an editor cannot change an article that is already approved or published
--   * approval is stamped (who, when) and cleared if the article leaves approval
--   * publishing stamps published_at unless the editor set one (scheduling)
-- Calls with no signed-in user (SQL editor, migrations) skip the role checks.
create or replace function public.articles_enforce_workflow()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_admin boolean := public.is_admin();
  v_was_approved boolean := false;
begin
  new.updated_at := now();

  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, v_uid);
  else
    v_was_approved := old.status in ('approved', 'published');
  end if;

  if v_uid is not null and not v_admin then
    if new.status in ('approved', 'published') then
      raise exception 'Only an admin can approve or publish an article.' using errcode = '42501';
    end if;
    if v_was_approved then
      raise exception 'Only an admin can change an approved or published article.' using errcode = '42501';
    end if;
  end if;

  if new.status in ('approved', 'published') then
    if not v_was_approved or new.approved_at is null then
      new.approved_by := coalesce(v_uid, new.approved_by);
      new.approved_at := now();
    end if;
  else
    new.approved_by := null;
    new.approved_at := null;
  end if;

  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;

  return new;
end;
$$;

create trigger articles_enforce_workflow
  before insert or update on public.articles
  for each row execute function public.articles_enforce_workflow();

-- Newsletter workflow ------------------------------------------------------------------
-- Only an admin can approve or send. Approval is stamped and is cleared if the
-- edition goes back to draft (for example after an edit).
create or replace function public.editions_enforce_workflow()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_admin boolean := public.is_admin();
  v_was_approved boolean := false;
begin
  new.updated_at := now();

  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, v_uid);
  else
    v_was_approved := old.status <> 'draft';
  end if;

  if v_uid is not null and not v_admin then
    if new.status <> 'draft' or v_was_approved then
      raise exception 'Only an admin can approve, send or change an approved edition.' using errcode = '42501';
    end if;
  end if;

  if new.status = 'draft' then
    new.approved_by := null;
    new.approved_at := null;
  elsif not v_was_approved or new.approved_at is null then
    new.approved_by := coalesce(v_uid, new.approved_by);
    new.approved_at := now();
  end if;

  if new.status = 'sent' and new.sent_at is null then
    new.sent_at := now();
  end if;

  return new;
end;
$$;

create trigger editions_enforce_workflow
  before insert or update on public.newsletter_editions
  for each row execute function public.editions_enforce_workflow();

-- Carousel approval ---------------------------------------------------------------------
create or replace function public.carousels_enforce_workflow()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(new.created_by, v_uid);
  end if;

  if new.status = 'approved' then
    if v_uid is not null and not public.is_admin() then
      raise exception 'Only an admin can approve a carousel.' using errcode = '42501';
    end if;
    if tg_op = 'INSERT' or old.status <> 'approved' then
      new.approved_by := coalesce(v_uid, new.approved_by);
      new.approved_at := now();
    end if;
  else
    new.approved_by := null;
    new.approved_at := null;
  end if;

  return new;
end;
$$;

create trigger carousels_enforce_workflow
  before insert or update on public.carousel_projects
  for each row execute function public.carousels_enforce_workflow();

-- The dashboard must always keep at least one admin --------------------------------------
create or replace function public.admin_users_keep_one_admin()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.role = 'admin' and (tg_op = 'DELETE' or new.role <> 'admin') then
    if not exists (select 1 from public.admin_users where role = 'admin' and id <> old.id) then
      raise exception 'There must be at least one admin.' using errcode = '23514';
    end if;
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger admin_users_keep_one_admin
  before update or delete on public.admin_users
  for each row execute function public.admin_users_keep_one_admin();

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.admin_users            enable row level security;
alter table public.categories             enable row level security;
alter table public.tags                   enable row level security;
alter table public.sources                enable row level security;
alter table public.articles               enable row level security;
alter table public.article_tags           enable row level security;
alter table public.article_notes          enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.newsletter_editions    enable row level security;
alter table public.newsletter_deliveries  enable row level security;
alter table public.carousel_projects      enable row level security;
alter table public.carousel_slides        enable row level security;
alter table public.activity_log           enable row level security;
alter table public.site_settings          enable row level security;
alter table public.pages                  enable row level security;

-- admin_users: staff can see the team; only admins change it.
create policy "Staff read team" on public.admin_users
  for select to authenticated using ((select public.is_staff()));
create policy "Admins add team" on public.admin_users
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update team" on public.admin_users
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove team" on public.admin_users
  for delete to authenticated using ((select public.is_admin()));

-- categories and tags: public vocabulary, staff-managed.
create policy "Anyone reads categories" on public.categories
  for select to anon, authenticated using (true);
create policy "Staff add categories" on public.categories
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update categories" on public.categories
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete categories" on public.categories
  for delete to authenticated using ((select public.is_admin()));

create policy "Anyone reads tags" on public.tags
  for select to anon, authenticated using (true);
create policy "Staff add tags" on public.tags
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update tags" on public.tags
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete tags" on public.tags
  for delete to authenticated using ((select public.is_admin()));

-- sources: internal research library.
create policy "Staff read sources" on public.sources
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add sources" on public.sources
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update sources" on public.sources
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete sources" on public.sources
  for delete to authenticated using ((select public.is_admin()));

-- articles: the public sees published articles whose publish time has passed.
create policy "Public reads published articles" on public.articles
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy "Staff read all articles" on public.articles
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add articles" on public.articles
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update articles" on public.articles
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete articles" on public.articles
  for delete to authenticated using ((select public.is_admin()));

create policy "Public reads tags of published articles" on public.article_tags
  for select to anon, authenticated
  using (
    exists (
      select 1 from public.articles a
      where a.id = article_id and a.status = 'published' and a.published_at <= now()
    )
  );
create policy "Staff read article tags" on public.article_tags
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add article tags" on public.article_tags
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff remove article tags" on public.article_tags
  for delete to authenticated using ((select public.is_staff()));

create policy "Staff read notes" on public.article_notes
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add notes" on public.article_notes
  for insert to authenticated with check ((select public.is_staff()));
create policy "Admins delete notes" on public.article_notes
  for delete to authenticated using ((select public.is_admin()));

-- subscribers: personal data. No public access at all; sign-up and
-- unsubscribe go through the functions in the next migration.
create policy "Staff read subscribers" on public.newsletter_subscribers
  for select to authenticated using ((select public.is_staff()));
create policy "Admins update subscribers" on public.newsletter_subscribers
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete subscribers" on public.newsletter_subscribers
  for delete to authenticated using ((select public.is_admin()));

-- editions: sent editions form the public archive.
create policy "Public reads sent editions" on public.newsletter_editions
  for select to anon, authenticated using (status = 'sent');
create policy "Staff read all editions" on public.newsletter_editions
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add editions" on public.newsletter_editions
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update editions" on public.newsletter_editions
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete editions" on public.newsletter_editions
  for delete to authenticated using ((select public.is_admin()));

create policy "Staff read deliveries" on public.newsletter_deliveries
  for select to authenticated using ((select public.is_staff()));
create policy "Admins record deliveries" on public.newsletter_deliveries
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update deliveries" on public.newsletter_deliveries
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- carousels: internal tool.
create policy "Staff read carousels" on public.carousel_projects
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add carousels" on public.carousel_projects
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update carousels" on public.carousel_projects
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Admins delete carousels" on public.carousel_projects
  for delete to authenticated using ((select public.is_admin()));

create policy "Staff read slides" on public.carousel_slides
  for select to authenticated using ((select public.is_staff()));
create policy "Staff add slides" on public.carousel_slides
  for insert to authenticated with check ((select public.is_staff()));
create policy "Staff update slides" on public.carousel_slides
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "Staff remove slides" on public.carousel_slides
  for delete to authenticated using ((select public.is_staff()));

-- activity log: append-only for staff.
create policy "Staff read activity" on public.activity_log
  for select to authenticated using ((select public.is_staff()));
create policy "Staff record activity" on public.activity_log
  for insert to authenticated with check ((select public.is_staff()) and actor_id = (select auth.uid()));

-- site settings and static pages: public copy, admin-managed.
create policy "Anyone reads site settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "Admins add site settings" on public.site_settings
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update site settings" on public.site_settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Anyone reads pages" on public.pages
  for select to anon, authenticated using (true);
create policy "Admins add pages" on public.pages
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins update pages" on public.pages
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ============================================================================
-- Table privileges
-- ----------------------------------------------------------------------------
-- RLS decides which ROWS a role sees; these grants decide which TABLES it can
-- touch at all. Visitors get read access only to tables with a public policy.
-- ============================================================================
revoke all on all tables in schema public from anon;

grant select on
  public.articles, public.article_tags, public.categories, public.tags,
  public.newsletter_editions, public.site_settings, public.pages
to anon;

grant select, insert, update, delete on all tables in schema public to authenticated;

-- >>> 20261130120200_functions.sql
-- ============================================================================
-- Pakistan Creator Economy — 3/5: API functions (RPC)
-- ============================================================================

-- Newsletter sign-up -------------------------------------------------------------
-- The only way a visitor can write to the database. Runs with definer rights
-- so the subscribers table itself can stay closed to the public.
-- Returns: 'subscribed' | 'already_subscribed' | 'resubscribed'
create or replace function public.subscribe_newsletter(
  p_email text,
  p_consent_text text,
  p_source text default 'website'
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_status text;
begin
  if v_email = '' or char_length(v_email) > 254 or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;
  -- No consent wording, no subscription.
  if btrim(coalesce(p_consent_text, '')) = '' then
    raise exception 'consent_required' using errcode = '22023';
  end if;

  select status into v_status from public.newsletter_subscribers where email = v_email;

  if not found then
    begin
      insert into public.newsletter_subscribers (email, status, consent, consent_text, source)
      values (v_email, 'subscribed', true, left(p_consent_text, 1000), left(coalesce(p_source, 'website'), 60));
      return 'subscribed';
    exception when unique_violation then
      return 'already_subscribed';
    end;
  end if;

  if v_status = 'subscribed' then
    return 'already_subscribed';
  end if;

  update public.newsletter_subscribers
     set status = 'subscribed',
         consent = true,
         consent_text = left(p_consent_text, 1000),
         source = left(coalesce(p_source, 'website'), 60),
         subscribed_at = now(),
         unsubscribed_at = null
   where email = v_email;
  return 'resubscribed';
end;
$$;

-- Unsubscribe by the private token carried in every email. Returns false when
-- the token does not match any subscriber.
create or replace function public.unsubscribe_newsletter(p_token uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.newsletter_subscribers
     set status = 'unsubscribed', unsubscribed_at = now()
   where unsubscribe_token = p_token and status = 'subscribed';
  if found then
    return true;
  end if;
  -- Already unsubscribed still counts as success for the reader.
  return exists (select 1 from public.newsletter_subscribers where unsubscribe_token = p_token);
end;
$$;

-- "Subscribe again" on the unsubscribe page. Only restores a subscription that
-- was created with consent in the first place.
create or replace function public.resubscribe_newsletter(p_token uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.newsletter_subscribers
     set status = 'subscribed', subscribed_at = now(), unsubscribed_at = null
   where unsubscribe_token = p_token and consent;
  return found;
end;
$$;

revoke all on function public.subscribe_newsletter(text, text, text) from public;
revoke all on function public.unsubscribe_newsletter(uuid) from public;
revoke all on function public.resubscribe_newsletter(uuid) from public;
grant execute on function public.subscribe_newsletter(text, text, text) to anon, authenticated;
grant execute on function public.unsubscribe_newsletter(uuid) to anon, authenticated;
grant execute on function public.resubscribe_newsletter(uuid) to anon, authenticated;

-- Team management -----------------------------------------------------------------
-- Gives dashboard access to someone who already has a Supabase Auth account.
-- Admin only. Returns: 'added' | 'updated' | 'user_not_found'
create or replace function public.add_staff_member(p_email text, p_role text default 'editor')
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
  v_email text := lower(btrim(coalesce(p_email, '')));
begin
  if not public.is_admin() then
    raise exception 'Only an admin can manage the team.' using errcode = '42501';
  end if;
  if p_role not in ('admin', 'editor') then
    raise exception 'invalid_role' using errcode = '22023';
  end if;

  select id into v_user_id from auth.users where lower(email) = v_email limit 1;
  if v_user_id is null then
    return 'user_not_found';
  end if;

  if exists (select 1 from public.admin_users where id = v_user_id) then
    update public.admin_users set role = p_role where id = v_user_id;
    return 'updated';
  end if;

  insert into public.admin_users (id, email, role) values (v_user_id, v_email, p_role);
  return 'added';
end;
$$;

revoke all on function public.add_staff_member(text, text) from public;
grant execute on function public.add_staff_member(text, text) to authenticated;

-- Carousel slides -------------------------------------------------------------------
-- Replaces every slide of a carousel in one transaction, so reordering can
-- never leave it half-saved. Runs with the caller's rights: RLS applies.
create or replace function public.replace_carousel_slides(p_carousel_id uuid, p_slides jsonb)
returns integer
language plpgsql
set search_path = ''
as $$
declare
  v_count integer;
begin
  if jsonb_typeof(p_slides) <> 'array' then
    raise exception 'slides_must_be_array' using errcode = '22023';
  end if;
  v_count := jsonb_array_length(p_slides);
  if v_count < 1 or v_count > 20 then
    raise exception 'invalid_slide_count' using errcode = '22023';
  end if;
  if not exists (select 1 from public.carousel_projects where id = p_carousel_id) then
    raise exception 'carousel_not_found' using errcode = 'P0002';
  end if;

  delete from public.carousel_slides where carousel_id = p_carousel_id;

  insert into public.carousel_slides
    (carousel_id, slide_number, slide_type, headline, body, background_style, image_url)
  select
    p_carousel_id,
    s.ordinality::integer,
    coalesce(s.value ->> 'slide_type', 'point'),
    coalesce(s.value ->> 'headline', ''),
    coalesce(s.value ->> 'body', ''),
    coalesce(s.value ->> 'background_style', 'light'),
    nullif(s.value ->> 'image_url', '')
  from jsonb_array_elements(p_slides) with ordinality as s (value, ordinality);

  update public.carousel_projects set slide_count = v_count where id = p_carousel_id;
  return v_count;
end;
$$;

revoke all on function public.replace_carousel_slides(uuid, jsonb) from public;
grant execute on function public.replace_carousel_slides(uuid, jsonb) to authenticated;

-- >>> 20261130120300_storage.sql
-- ============================================================================
-- Pakistan Creator Economy — 4/5: image storage
-- ----------------------------------------------------------------------------
-- One public bucket for editorial images. Anyone can view a file by its URL
-- (it is published content); only staff can upload, replace, list or delete.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do nothing;

create policy "Staff list media" on storage.objects
  for select to authenticated
  using (bucket_id = 'media' and (select public.is_staff()));

create policy "Staff upload media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_staff()));

create policy "Staff replace media" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and (select public.is_staff()))
  with check (bucket_id = 'media' and (select public.is_staff()));

create policy "Staff delete media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and (select public.is_staff()));

-- >>> 20261130120400_seed.sql
-- ============================================================================
-- Pakistan Creator Economy — 5/5: starting data
-- ----------------------------------------------------------------------------
-- Real configuration, not demonstration content: the topic list used by the
-- public filters and the single settings row. Both are editable in
-- /admin/settings. Demonstration articles are loaded separately from the
-- dashboard and can be removed there in one click.
-- ============================================================================

insert into public.categories (name, slug, description, sort_order) values
  ('Monetisation',       'monetisation',       'How creators earn: ads, sponsorships, memberships, products and services.', 10),
  ('Platforms',          'platforms',          'Product, policy and payout changes at the platforms creators build on.',    20),
  ('Brand Partnerships', 'brand-partnerships', 'Influencer marketing, sponsorship deals and working with agencies.',        30),
  ('Creator Businesses', 'creator-businesses', 'Creators building companies, products and teams.',                          40),
  ('Growth & Audience',  'growth-audience',    'Formats, distribution and audience building.',                              50),
  ('Tools & AI',         'tools-ai',           'Software and AI that change how content is made and sold.',                 60),
  ('Policy & Industry',  'policy-industry',    'Regulation, payments and the wider industry.',                              70)
on conflict (slug) do nothing;

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

commit;
