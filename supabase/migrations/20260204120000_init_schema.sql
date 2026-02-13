-- Initial schema for “Elhoussine & Zineb” (Supabase / Postgres)
-- Apply via Supabase SQL editor or `supabase db push`.

begin;

-- Extensions
create extension if not exists pgcrypto;

-- Helpers
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_space_member(target_space_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.space_members sm
    where sm.space_id = target_space_id
      and sm.user_id = auth.uid()
  );
$$;

-- Core tables
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text null,
  created_at timestamptz not null default now()
);

create table if not exists public.spaces (
  id uuid primary key default gen_random_uuid(),
  slug text unique null,
  title text not null,
  wedding_date date null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.space_members (
  space_id uuid not null references public.spaces(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (space_id, user_id)
);

create index if not exists space_members_user_id_idx on public.space_members(user_id);

-- Landing page
create table if not exists public.daily_quotes (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  quote text not null,
  quote_date date not null,
  created_at timestamptz not null default now(),
  unique (space_id, quote_date)
);

create index if not exists daily_quotes_space_date_idx on public.daily_quotes(space_id, quote_date);

create table if not exists public.sticky_notes (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete restrict,
  content text not null,
  pinned boolean not null default true,
  expires_at timestamptz null,
  created_at timestamptz not null default now()
);

create index if not exists sticky_notes_space_created_idx on public.sticky_notes(space_id, created_at desc);

-- Timeline
create table if not exists public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  title text not null,
  event_date date not null,
  location_name text null,
  lat double precision null,
  lng double precision null,
  story text null,
  cover_photo_path text null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);

create index if not exists timeline_events_space_date_idx on public.timeline_events(space_id, event_date desc);

-- Wishlist
create table if not exists public.wishlist_categories (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  name text not null,
  sort_order int not null default 0
);

create index if not exists wishlist_categories_space_sort_idx on public.wishlist_categories(space_id, sort_order, name);

create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  category_id uuid null references public.wishlist_categories(id) on delete set null,
  name text not null,
  image_path text null,
  link text null,
  estimated_price numeric(12, 2) null check (estimated_price is null or estimated_price >= 0),
  target_amount numeric(12, 2) null check (target_amount is null or target_amount >= 0),
  current_amount numeric(12, 2) not null default 0 check (current_amount >= 0),
  status text not null default 'pending' check (status in ('pending', 'purchased', 'canceled')),
  notes text null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);

create index if not exists wishlist_items_space_status_idx on public.wishlist_items(space_id, status, created_at desc);

create table if not exists public.wishlist_contributions (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  item_id uuid not null references public.wishlist_items(id) on delete cascade,
  contributor_id uuid not null references public.profiles(id) on delete restrict,
  amount numeric(12, 2) not null check (amount > 0),
  created_at timestamptz not null default now()
);

create index if not exists wishlist_contributions_item_created_idx on public.wishlist_contributions(item_id, created_at desc);

-- Diary
create table if not exists public.diary_entries (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete restrict,
  title text null,
  content jsonb not null default '{}'::jsonb,
  mood text null,
  visibility text not null default 'shared' check (visibility in ('shared', 'private', 'surprise')),
  unlock_at timestamptz null,
  voice_note_path text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint diary_surprise_unlock_check check (
    (visibility <> 'surprise' and unlock_at is null) or
    (visibility = 'surprise' and unlock_at is not null)
  )
);

create trigger diary_entries_set_updated_at
before update on public.diary_entries
for each row execute function public.set_updated_at();

create index if not exists diary_entries_space_created_idx on public.diary_entries(space_id, created_at desc);
create index if not exists diary_entries_author_created_idx on public.diary_entries(author_id, created_at desc);

-- Gallery
create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  name text not null,
  year int null check (year is null or (year >= 1900 and year <= 3000)),
  created_at timestamptz not null default now()
);

create index if not exists albums_space_year_idx on public.albums(space_id, year, created_at desc);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  uploaded_by uuid not null references public.profiles(id) on delete restrict,
  album_id uuid null references public.albums(id) on delete set null,
  storage_path text not null,
  thumb_path text null,
  taken_at timestamptz null,
  story text null,
  created_at timestamptz not null default now()
);

create index if not exists photos_space_created_idx on public.photos(space_id, created_at desc);
create index if not exists photos_album_created_idx on public.photos(album_id, created_at desc);

create table if not exists public.photo_tags (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  unique (space_id, name)
);

create index if not exists photo_tags_space_name_idx on public.photo_tags(space_id, name);

create table if not exists public.photo_tag_links (
  photo_id uuid not null references public.photos(id) on delete cascade,
  tag_id uuid not null references public.photo_tags(id) on delete cascade,
  primary key (photo_id, tag_id)
);

create index if not exists photo_tag_links_tag_id_idx on public.photo_tag_links(tag_id);

-- Bucket list
create table if not exists public.bucket_list_items (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  title text not null,
  details text null,
  status text not null default 'todo' check (status in ('todo', 'done')),
  done_at timestamptz null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  constraint bucket_done_at_check check (
    (status = 'done' and done_at is not null) or
    (status <> 'done' and done_at is null)
  )
);

create index if not exists bucket_list_space_status_idx on public.bucket_list_items(space_id, status, created_at desc);

-- RLS
alter table public.profiles enable row level security;
alter table public.spaces enable row level security;
alter table public.space_members enable row level security;
alter table public.daily_quotes enable row level security;
alter table public.sticky_notes enable row level security;
alter table public.timeline_events enable row level security;
alter table public.wishlist_categories enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.wishlist_contributions enable row level security;
alter table public.diary_entries enable row level security;
alter table public.albums enable row level security;
alter table public.photos enable row level security;
alter table public.photo_tags enable row level security;
alter table public.photo_tag_links enable row level security;
alter table public.bucket_list_items enable row level security;

-- Profiles: user can manage only their own profile
create policy profiles_select_own
on public.profiles for select
using (id = auth.uid());

create policy profiles_insert_own
on public.profiles for insert
with check (id = auth.uid());

create policy profiles_update_own
on public.profiles for update
using (id = auth.uid())
with check (id = auth.uid());

-- Spaces: visible to members; creation requires authenticated user
create policy spaces_select_member
on public.spaces for select
using (public.is_space_member(id));

create policy spaces_insert_authenticated
on public.spaces for insert
with check (auth.uid() is not null and created_by = auth.uid());

create policy spaces_update_member
on public.spaces for update
using (public.is_space_member(id))
with check (public.is_space_member(id));

create policy spaces_delete_member
on public.spaces for delete
using (public.is_space_member(id));

-- Space members: members can see membership; inserts/updates restricted to owners
create or replace function public.is_space_owner(target_space_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.space_members sm
    where sm.space_id = target_space_id
      and sm.user_id = auth.uid()
      and sm.role = 'owner'
  );
$$;

create policy space_members_select_member
on public.space_members for select
using (public.is_space_member(space_id));

create policy space_members_insert_owner
on public.space_members for insert
with check (public.is_space_owner(space_id));

create policy space_members_update_owner
on public.space_members for update
using (public.is_space_owner(space_id))
with check (public.is_space_owner(space_id));

create policy space_members_delete_owner
on public.space_members for delete
using (public.is_space_owner(space_id));

-- Simple member-scoped tables (full CRUD within the space)
create policy daily_quotes_member_all
on public.daily_quotes for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy sticky_notes_member_all
on public.sticky_notes for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy timeline_events_member_all
on public.timeline_events for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy wishlist_categories_member_all
on public.wishlist_categories for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy wishlist_items_member_all
on public.wishlist_items for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy wishlist_contributions_member_all
on public.wishlist_contributions for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy albums_member_all
on public.albums for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy photos_member_all
on public.photos for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy photo_tags_member_all
on public.photo_tags for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

create policy photo_tag_links_member_all
on public.photo_tag_links for all
using (
  exists (
    select 1
    from public.photos p
    where p.id = photo_tag_links.photo_id
      and public.is_space_member(p.space_id)
  )
)
with check (
  exists (
    select 1
    from public.photos p
    where p.id = photo_tag_links.photo_id
      and public.is_space_member(p.space_id)
  )
);

create policy bucket_list_items_member_all
on public.bucket_list_items for all
using (public.is_space_member(space_id))
with check (public.is_space_member(space_id));

-- Diary: special visibility rules
create policy diary_entries_select
on public.diary_entries for select
using (
  public.is_space_member(space_id)
  and (
    visibility = 'shared'
    or (visibility = 'private' and author_id = auth.uid())
    or (visibility = 'surprise' and (author_id = auth.uid() or now() >= unlock_at))
  )
);

create policy diary_entries_insert
on public.diary_entries for insert
with check (
  public.is_space_member(space_id) and author_id = auth.uid()
);

create policy diary_entries_update
on public.diary_entries for update
using (
  public.is_space_member(space_id) and author_id = auth.uid()
)
with check (
  public.is_space_member(space_id) and author_id = auth.uid()
);

create policy diary_entries_delete
on public.diary_entries for delete
using (
  public.is_space_member(space_id) and author_id = auth.uid()
);

commit;

