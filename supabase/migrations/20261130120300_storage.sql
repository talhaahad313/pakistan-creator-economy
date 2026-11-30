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
