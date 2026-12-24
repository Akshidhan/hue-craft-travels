-- =============================================================================
-- elsewhere Travels & Tours — Destination & Sri Lanka Category Catalogue
-- 1. public.international_destinations (6 continents, 61 countries)
-- 2. public.sri_lanka_destinations (9 provinces, 95 places)
-- 3. public.sri_lanka_categories (18 Sri Lanka tour categories)
-- 4. public.sri_lanka_category_places (curated category-place rankings + private staff_note)
-- =============================================================================

-- 1. International Destinations (Continent-Wise)
create table if not exists public.international_destinations (
  id bigint generated always as identity primary key,
  slug text not null unique,
  country_name text not null,
  continent text not null check (
    continent in (
      'Asia',
      'Africa',
      'Europe',
      'North America & Caribbean',
      'South America',
      'Australia & Oceania'
    )
  ),
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists international_destinations_continent_sort_idx
  on public.international_destinations (continent, sort_order, country_name);

create index if not exists international_destinations_published_idx
  on public.international_destinations (sort_order)
  where is_published = true;

alter table public.international_destinations enable row level security;

grant select on public.international_destinations to anon, authenticated;
grant insert, update, delete on public.international_destinations to authenticated;
grant all on public.international_destinations to service_role;

drop policy if exists "international_destinations_public_select" on public.international_destinations;
create policy "international_destinations_public_select"
  on public.international_destinations for select to anon, authenticated
  using (is_published = true);

drop policy if exists "international_destinations_staff_select" on public.international_destinations;
create policy "international_destinations_staff_select"
  on public.international_destinations for select to authenticated
  using ((select private.is_staff()));

drop policy if exists "international_destinations_manager_insert" on public.international_destinations;
create policy "international_destinations_manager_insert"
  on public.international_destinations for insert to authenticated
  with check ((select private.is_manager()));

drop policy if exists "international_destinations_manager_update" on public.international_destinations;
create policy "international_destinations_manager_update"
  on public.international_destinations for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));

drop policy if exists "international_destinations_admin_delete" on public.international_destinations;
create policy "international_destinations_admin_delete"
  on public.international_destinations for delete to authenticated
  using ((select private.is_admin()));

-- 2. Sri Lanka Destinations (Province-Wise)
create table if not exists public.sri_lanka_destinations (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  province text not null check (
    province in (
      'Western Province',
      'Central Province',
      'Southern Province',
      'Northern Province',
      'Eastern Province',
      'North Central Province',
      'North Western Province',
      'Uva Province',
      'Sabaragamuwa Province'
    )
  ),
  secondary_province text null check (
    secondary_province is null or secondary_province in (
      'Western Province',
      'Central Province',
      'Southern Province',
      'Northern Province',
      'Eastern Province',
      'North Central Province',
      'North Western Province',
      'Uva Province',
      'Sabaragamuwa Province'
    )
  ),
  highlight text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists sri_lanka_destinations_province_sort_idx
  on public.sri_lanka_destinations (province, sort_order, name);

create index if not exists sri_lanka_destinations_secondary_province_idx
  on public.sri_lanka_destinations (secondary_province)
  where secondary_province is not null;

create index if not exists sri_lanka_destinations_published_idx
  on public.sri_lanka_destinations (sort_order)
  where is_published = true;

alter table public.sri_lanka_destinations enable row level security;

grant select on public.sri_lanka_destinations to anon, authenticated;
grant insert, update, delete on public.sri_lanka_destinations to authenticated;
grant all on public.sri_lanka_destinations to service_role;

drop policy if exists "sri_lanka_destinations_public_select" on public.sri_lanka_destinations;
create policy "sri_lanka_destinations_public_select"
  on public.sri_lanka_destinations for select to anon, authenticated
  using (is_published = true);

drop policy if exists "sri_lanka_destinations_staff_select" on public.sri_lanka_destinations;
create policy "sri_lanka_destinations_staff_select"
  on public.sri_lanka_destinations for select to authenticated
  using ((select private.is_staff()));

drop policy if exists "sri_lanka_destinations_manager_insert" on public.sri_lanka_destinations;
create policy "sri_lanka_destinations_manager_insert"
  on public.sri_lanka_destinations for insert to authenticated
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_destinations_manager_update" on public.sri_lanka_destinations;
create policy "sri_lanka_destinations_manager_update"
  on public.sri_lanka_destinations for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_destinations_admin_delete" on public.sri_lanka_destinations;
create policy "sri_lanka_destinations_admin_delete"
  on public.sri_lanka_destinations for delete to authenticated
  using ((select private.is_admin()));

-- 3. Sri Lanka Categories (18 Official Tourism Categories)
create table if not exists public.sri_lanka_categories (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  place_column_label text not null default 'Place',
  detail_column_label text not null default 'What for',
  advisory_note text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists sri_lanka_categories_sort_idx
  on public.sri_lanka_categories (sort_order)
  where is_published = true;

alter table public.sri_lanka_categories enable row level security;

grant select on public.sri_lanka_categories to anon, authenticated;
grant insert, update, delete on public.sri_lanka_categories to authenticated;
grant all on public.sri_lanka_categories to service_role;

drop policy if exists "sri_lanka_categories_public_select" on public.sri_lanka_categories;
create policy "sri_lanka_categories_public_select"
  on public.sri_lanka_categories for select to anon, authenticated
  using (is_published = true);

drop policy if exists "sri_lanka_categories_staff_select" on public.sri_lanka_categories;
create policy "sri_lanka_categories_staff_select"
  on public.sri_lanka_categories for select to authenticated
  using ((select private.is_staff()));

drop policy if exists "sri_lanka_categories_manager_insert" on public.sri_lanka_categories;
create policy "sri_lanka_categories_manager_insert"
  on public.sri_lanka_categories for insert to authenticated
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_categories_manager_update" on public.sri_lanka_categories;
create policy "sri_lanka_categories_manager_update"
  on public.sri_lanka_categories for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_categories_admin_delete" on public.sri_lanka_categories;
create policy "sri_lanka_categories_admin_delete"
  on public.sri_lanka_categories for delete to authenticated
  using ((select private.is_admin()));

-- 4. Sri Lanka Places by Category (Curated Ranked Entries + Private staff_note)
create table if not exists public.sri_lanka_category_places (
  id bigint generated always as identity primary key,
  category_slug text not null references public.sri_lanka_categories (slug) on update cascade on delete cascade,
  place_name text not null,
  highlights text not null,
  best_months text not null default '',
  is_available boolean not null default true,
  staff_note text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (category_slug, place_name)
);

create index if not exists sri_lanka_category_places_cat_sort_idx
  on public.sri_lanka_category_places (category_slug, sort_order);

create index if not exists sri_lanka_category_places_published_idx
  on public.sri_lanka_category_places (category_slug, sort_order)
  where is_published = true;

alter table public.sri_lanka_category_places enable row level security;

-- Column-level restriction: anon can NEVER read private staff_note even via direct Data API
revoke all on public.sri_lanka_category_places from anon, authenticated;
grant select (
  id,
  category_slug,
  place_name,
  highlights,
  best_months,
  is_available,
  sort_order,
  is_published,
  created_at
) on public.sri_lanka_category_places to anon;
grant select, insert, update, delete on public.sri_lanka_category_places to authenticated;
grant all on public.sri_lanka_category_places to service_role;

drop policy if exists "sri_lanka_category_places_public_select" on public.sri_lanka_category_places;
create policy "sri_lanka_category_places_public_select"
  on public.sri_lanka_category_places for select to anon, authenticated
  using (is_published = true);

drop policy if exists "sri_lanka_category_places_staff_select" on public.sri_lanka_category_places;
create policy "sri_lanka_category_places_staff_select"
  on public.sri_lanka_category_places for select to authenticated
  using ((select private.is_staff()));

drop policy if exists "sri_lanka_category_places_manager_insert" on public.sri_lanka_category_places;
create policy "sri_lanka_category_places_manager_insert"
  on public.sri_lanka_category_places for insert to authenticated
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_category_places_manager_update" on public.sri_lanka_category_places;
create policy "sri_lanka_category_places_manager_update"
  on public.sri_lanka_category_places for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));

drop policy if exists "sri_lanka_category_places_admin_delete" on public.sri_lanka_category_places;
create policy "sri_lanka_category_places_admin_delete"
  on public.sri_lanka_category_places for delete to authenticated
  using ((select private.is_admin()));
