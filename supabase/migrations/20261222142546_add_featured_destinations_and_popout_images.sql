-- =============================================================================
-- Hue Craft Travels & Tourism — Featured Destinations & Pop-Out Subject Visuals
-- Adds public.featured_destinations with RLS & indexes, plus pop-out image columns
-- on public.visa_countries for layered background + overflowing subject cards.
-- =============================================================================

-- 1. Featured Destinations table (homepage asymmetric showcase + Admin CRUD)
create table if not exists public.featured_destinations (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  region text not null,
  highlight text not null default '',
  href text not null default '/sri-lanka-tours',
  bg_image_url text not null default '',
  subject_image_url text not null default '',
  is_large boolean not null default false,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists featured_destinations_pub_order_idx
  on public.featured_destinations (is_published, sort_order, id);

drop trigger if exists featured_destinations_set_updated_at on public.featured_destinations;
create trigger featured_destinations_set_updated_at
  before update on public.featured_destinations
  for each row execute function private.set_updated_at();

-- Explicit PostgREST Data API grants
grant select on public.featured_destinations to anon, authenticated;
grant select, insert, update, delete on public.featured_destinations to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Strict Row Level Security matching existing catalog tables
alter table public.featured_destinations enable row level security;

drop policy if exists "featured_destinations_public_or_staff_select" on public.featured_destinations;
create policy "featured_destinations_public_or_staff_select"
  on public.featured_destinations for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));

drop policy if exists "featured_destinations_staff_insert" on public.featured_destinations;
create policy "featured_destinations_staff_insert"
  on public.featured_destinations for insert
  to authenticated
  with check ((select private.is_staff()));

drop policy if exists "featured_destinations_staff_update" on public.featured_destinations;
create policy "featured_destinations_staff_update"
  on public.featured_destinations for update
  to authenticated
  using ((select private.is_staff()))
  with check ((select private.is_staff()));

drop policy if exists "featured_destinations_staff_delete" on public.featured_destinations;
create policy "featured_destinations_staff_delete"
  on public.featured_destinations for delete
  to authenticated
  using ((select private.is_staff()));

-- 2. Pop-out background & extracted subject columns on public.visa_countries
alter table public.visa_countries
  add column if not exists bg_image_url text not null default '',
  add column if not exists subject_image_url text not null default '';
