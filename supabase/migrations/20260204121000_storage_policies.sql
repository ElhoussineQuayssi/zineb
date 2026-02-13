-- Storage policies for couple assets:
-- Buckets:
--   - couple-photos
--   - couple-voice-notes
--   - couple-covers (optional)
-- Object name convention:
--   {space_id}/... (space_id is the first path segment)

begin;

create or replace function public.try_parse_uuid(value text)
returns uuid
language plpgsql
immutable
as $$
begin
  return value::uuid;
exception when others then
  return null;
end;
$$;

create or replace function public.storage_space_id(object_name text)
returns uuid
language sql
immutable
as $$
  select public.try_parse_uuid(split_part(object_name, '/', 1));
$$;

-- Policies are created on storage.objects. Names are global within the table.
-- Drop/recreate to keep idempotent.

drop policy if exists "couple_assets_select" on storage.objects;
create policy "couple_assets_select"
on storage.objects for select
using (
  bucket_id in ('couple-photos', 'couple-voice-notes', 'couple-covers')
  and public.storage_space_id(name) is not null
  and public.is_space_member(public.storage_space_id(name))
);

drop policy if exists "couple_assets_insert" on storage.objects;
create policy "couple_assets_insert"
on storage.objects for insert
with check (
  auth.uid() is not null
  and bucket_id in ('couple-photos', 'couple-voice-notes', 'couple-covers')
  and public.storage_space_id(name) is not null
  and public.is_space_member(public.storage_space_id(name))
);

drop policy if exists "couple_assets_update" on storage.objects;
create policy "couple_assets_update"
on storage.objects for update
using (
  bucket_id in ('couple-photos', 'couple-voice-notes', 'couple-covers')
  and public.storage_space_id(name) is not null
  and public.is_space_member(public.storage_space_id(name))
)
with check (
  bucket_id in ('couple-photos', 'couple-voice-notes', 'couple-covers')
  and public.storage_space_id(name) is not null
  and public.is_space_member(public.storage_space_id(name))
);

drop policy if exists "couple_assets_delete" on storage.objects;
create policy "couple_assets_delete"
on storage.objects for delete
using (
  bucket_id in ('couple-photos', 'couple-voice-notes', 'couple-covers')
  and public.storage_space_id(name) is not null
  and public.is_space_member(public.storage_space_id(name))
);

commit;

