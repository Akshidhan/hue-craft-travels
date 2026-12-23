-- =============================================================================
-- Hue Craft Travels & Tourism — Security Hardening Migration
-- 1. Least-privilege role helpers (private.is_admin, private.is_manager) & RLS
-- 2. Distributed persistent rate limiting (private.rate_limits + service_role RPC)
-- 3. Upgrade plaintext http:// embassy URL on visa_countries to https://
-- =============================================================================

-- 1. Granular role helper functions in unexposed private schema
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke execute on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create or replace function private.is_manager()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role in ('admin', 'staff')
  );
$$;

revoke execute on function private.is_manager() from public, anon;
grant execute on function private.is_manager() to authenticated;

-- 2. Tighten RLS policies for least-privilege role separation

-- Customers: staff read/insert, manager update, admin-only delete
drop policy if exists "customers_staff_update" on public.customers;
create policy "customers_staff_update"
  on public.customers for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));

drop policy if exists "customers_staff_delete" on public.customers;
create policy "customers_staff_delete"
  on public.customers for delete to authenticated
  using ((select private.is_admin()));

-- Suppliers: staff read, admin-only insert/update/delete
drop policy if exists "suppliers_staff_insert" on public.suppliers;
create policy "suppliers_staff_insert"
  on public.suppliers for insert to authenticated
  with check ((select private.is_admin()));

drop policy if exists "suppliers_staff_update" on public.suppliers;
create policy "suppliers_staff_update"
  on public.suppliers for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists "suppliers_staff_delete" on public.suppliers;
create policy "suppliers_staff_delete"
  on public.suppliers for delete to authenticated
  using ((select private.is_admin()));

-- Enquiries / Quotations / Communication Logs: admin-only delete
drop policy if exists "enquiries_staff_delete" on public.enquiries;
create policy "enquiries_staff_delete"
  on public.enquiries for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "quotations_staff_delete" on public.quotations;
create policy "quotations_staff_delete"
  on public.quotations for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "communication_logs_staff_delete" on public.communication_logs;
create policy "communication_logs_staff_delete"
  on public.communication_logs for delete to authenticated
  using ((select private.is_admin()));

-- Payment records: staff read, admin-only financial writes & deletes
drop policy if exists "payment_records_staff_insert" on public.payment_records;
create policy "payment_records_staff_insert"
  on public.payment_records for insert to authenticated
  with check ((select private.is_admin()));

drop policy if exists "payment_records_staff_update" on public.payment_records;
create policy "payment_records_staff_update"
  on public.payment_records for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists "payment_records_staff_delete" on public.payment_records;
create policy "payment_records_staff_delete"
  on public.payment_records for delete to authenticated
  using ((select private.is_admin()));

-- Catalog tables: manager (admin/staff) write, admin-only delete
drop policy if exists "tour_packages_staff_insert" on public.tour_packages;
create policy "tour_packages_staff_insert"
  on public.tour_packages for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "tour_packages_staff_update" on public.tour_packages;
create policy "tour_packages_staff_update"
  on public.tour_packages for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "tour_packages_staff_delete" on public.tour_packages;
create policy "tour_packages_staff_delete"
  on public.tour_packages for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "visa_countries_staff_insert" on public.visa_countries;
create policy "visa_countries_staff_insert"
  on public.visa_countries for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "visa_countries_staff_update" on public.visa_countries;
create policy "visa_countries_staff_update"
  on public.visa_countries for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "visa_countries_staff_delete" on public.visa_countries;
create policy "visa_countries_staff_delete"
  on public.visa_countries for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "vehicles_staff_insert" on public.vehicles;
create policy "vehicles_staff_insert"
  on public.vehicles for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "vehicles_staff_update" on public.vehicles;
create policy "vehicles_staff_update"
  on public.vehicles for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "vehicles_staff_delete" on public.vehicles;
create policy "vehicles_staff_delete"
  on public.vehicles for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "experiences_staff_insert" on public.experiences;
create policy "experiences_staff_insert"
  on public.experiences for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "experiences_staff_update" on public.experiences;
create policy "experiences_staff_update"
  on public.experiences for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "experiences_staff_delete" on public.experiences;
create policy "experiences_staff_delete"
  on public.experiences for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "testimonials_staff_insert" on public.testimonials;
create policy "testimonials_staff_insert"
  on public.testimonials for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "testimonials_staff_update" on public.testimonials;
create policy "testimonials_staff_update"
  on public.testimonials for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "testimonials_staff_delete" on public.testimonials;
create policy "testimonials_staff_delete"
  on public.testimonials for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "faqs_staff_insert" on public.faqs;
create policy "faqs_staff_insert"
  on public.faqs for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "faqs_staff_update" on public.faqs;
create policy "faqs_staff_update"
  on public.faqs for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "faqs_staff_delete" on public.faqs;
create policy "faqs_staff_delete"
  on public.faqs for delete to authenticated
  using ((select private.is_admin()));

drop policy if exists "featured_destinations_staff_insert" on public.featured_destinations;
create policy "featured_destinations_staff_insert"
  on public.featured_destinations for insert to authenticated
  with check ((select private.is_manager()));
drop policy if exists "featured_destinations_staff_update" on public.featured_destinations;
create policy "featured_destinations_staff_update"
  on public.featured_destinations for update to authenticated
  using ((select private.is_manager()))
  with check ((select private.is_manager()));
drop policy if exists "featured_destinations_staff_delete" on public.featured_destinations;
create policy "featured_destinations_staff_delete"
  on public.featured_destinations for delete to authenticated
  using ((select private.is_admin()));

-- Storage (`media` bucket): manager upload/update, admin-only delete
drop policy if exists "media_staff_insert" on storage.objects;
create policy "media_staff_insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select private.is_manager()));

drop policy if exists "media_staff_update" on storage.objects;
create policy "media_staff_update"
  on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select private.is_manager()))
  with check (bucket_id = 'media' and (select private.is_manager()));

drop policy if exists "media_staff_delete" on storage.objects;
create policy "media_staff_delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));

-- 3. Persistent distributed rate limiting (unexposed private table + service_role RPC)
create table if not exists private.rate_limits (
  key text primary key,
  count integer not null default 1,
  reset_at timestamptz not null
);

create index if not exists rate_limits_reset_at_idx on private.rate_limits (reset_at);
alter table private.rate_limits enable row level security;

create or replace function public.check_rate_limit(
  p_key text,
  p_max integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := now();
  v_reset timestamptz := v_now + make_interval(secs => greatest(1, p_window_seconds));
  v_count integer;
begin
  -- Opportunistically prune expired buckets
  delete from private.rate_limits where reset_at <= v_now;

  insert into private.rate_limits (key, count, reset_at)
  values (p_key, 1, v_reset)
  on conflict (key) do update
  set
    count = case
      when private.rate_limits.reset_at <= v_now then 1
      else private.rate_limits.count + 1
    end,
    reset_at = case
      when private.rate_limits.reset_at <= v_now then v_reset
      else private.rate_limits.reset_at
    end
  returning count into v_count;

  return v_count <= greatest(1, p_max);
end;
$$;

revoke all on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;

-- 4. Upgrade plaintext http:// embassy URL to https://
update public.visa_countries
set official_website_url = 'https://lk.china-embassy.gov.cn/eng/'
where slug = 'china'
  and official_website_url = 'http://lk.china-embassy.gov.cn/eng/';
