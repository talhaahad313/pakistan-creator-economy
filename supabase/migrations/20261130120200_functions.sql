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
