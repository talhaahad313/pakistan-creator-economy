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
