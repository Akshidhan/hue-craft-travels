-- =============================================================================
-- Elsewhere Travels & Tourism — Initial Database Schema, RLS & Storage Policies
-- Project: elsewhere-travels (qdlhmbfxfzazlghpcind)
-- =============================================================================

-- 1. Private helper schema (not exposed via PostgREST Data API)
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- 2. Sequences for human-readable booking & quotation references
create sequence if not exists public.booking_ref_seq start with 1001 increment by 1;
create sequence if not exists public.quote_num_seq start with 1001 increment by 1;

-- 3. Staff & User Profiles (links 1:1 with auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  role text not null default 'customer'
    check (role in ('customer', 'admin', 'staff', 'ticketing', 'visa_agent')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_role_idx on public.profiles (role);

-- Private RLS helper checking staff role safely without recursion
create or replace function private.is_staff()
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
      and role in ('admin', 'staff', 'ticketing', 'visa_agent')
  );
$$;

revoke execute on function private.is_staff() from public, anon;
grant execute on function private.is_staff() to authenticated;

create or replace function private.current_user_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where id = (select auth.uid());
$$;

revoke execute on function private.current_user_role() from public, anon;
grant execute on function private.current_user_role() to authenticated;

-- Trigger helper for updated_at
create or replace function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Trigger to auto-create profile with safe non-privileged 'customer' role
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- 4. Customers CRM
create table public.customers (
  id bigint generated always as identity primary key,
  full_name text not null,
  email text not null unique,
  phone text,
  whatsapp text,
  nationality text,
  preferred_currency text not null default 'USD' check (preferred_currency in ('USD', 'LKR')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index customers_created_at_idx on public.customers (created_at desc);

create trigger customers_set_updated_at
  before update on public.customers
  for each row execute function private.set_updated_at();

-- 5. Suppliers Directory (vehicles, hotels, tour operators, airlines, experiences)
create table public.suppliers (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null check (category in ('vehicle', 'hotel', 'tour_operator', 'airline', 'experience')),
  contact_person text,
  email text,
  phone text,
  location text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index suppliers_category_idx on public.suppliers (category);
create index suppliers_is_active_idx on public.suppliers (is_active);

create trigger suppliers_set_updated_at
  before update on public.suppliers
  for each row execute function private.set_updated_at();

-- 6. Central Enquiries & Bookings
create table public.enquiries (
  id bigint generated always as identity primary key,
  booking_ref text not null unique,
  customer_id bigint not null references public.customers (id) on delete restrict,
  enquiry_type text not null check (
    enquiry_type in (
      'general',
      'visa',
      'flight',
      'tour_international',
      'tour_inbound',
      'tour_domestic',
      'vehicle',
      'hotel',
      'experience',
      'custom_trip'
    )
  ),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled')
  ),
  payment_status text not null default 'unpaid' check (
    payment_status in ('unpaid', 'deposit_paid', 'paid', 'refunded')
  ),
  source_page text,
  details jsonb not null default '{}'::jsonb,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index enquiries_customer_id_idx on public.enquiries (customer_id);
create index enquiries_assigned_to_idx on public.enquiries (assigned_to);
create index enquiries_type_status_idx on public.enquiries (enquiry_type, status);
create index enquiries_created_at_idx on public.enquiries (created_at desc);

create or replace function private.assign_booking_ref()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.booking_ref is null or btrim(new.booking_ref) = '' then
    new.booking_ref :=
      'HC-' ||
      to_char(now() at time zone 'Asia/Colombo', 'YYYY') ||
      '-' ||
      lpad(nextval('public.booking_ref_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

create trigger enquiries_assign_booking_ref
  before insert on public.enquiries
  for each row execute function private.assign_booking_ref();

create trigger enquiries_set_updated_at
  before update on public.enquiries
  for each row execute function private.set_updated_at();

-- 7. Quotations Management
create table public.quotations (
  id bigint generated always as identity primary key,
  enquiry_id bigint not null references public.enquiries (id) on delete cascade,
  quote_number text not null unique,
  amount numeric(12, 2) not null check (amount >= 0),
  currency text not null default 'USD' check (currency in ('USD', 'LKR')),
  summary text,
  line_items jsonb not null default '[]'::jsonb,
  valid_until date,
  status text not null default 'draft' check (
    status in ('draft', 'sent', 'accepted', 'revised', 'declined')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index quotations_enquiry_id_idx on public.quotations (enquiry_id);

create or replace function private.assign_quote_number()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.quote_number is null or btrim(new.quote_number) = '' then
    new.quote_number :=
      'HCQ-' ||
      to_char(now() at time zone 'Asia/Colombo', 'YYYY') ||
      '-' ||
      lpad(nextval('public.quote_num_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

create trigger quotations_assign_quote_number
  before insert on public.quotations
  for each row execute function private.assign_quote_number();

create trigger quotations_set_updated_at
  before update on public.quotations
  for each row execute function private.set_updated_at();

-- 8. Customer Communication Records
create table public.communication_logs (
  id bigint generated always as identity primary key,
  enquiry_id bigint not null references public.enquiries (id) on delete cascade,
  staff_id uuid references public.profiles (id) on delete set null,
  channel text not null check (channel in ('email', 'whatsapp', 'phone', 'internal_note')),
  summary text not null,
  created_at timestamptz not null default now()
);

create index communication_logs_enquiry_id_idx on public.communication_logs (enquiry_id, created_at desc);
create index communication_logs_staff_id_idx on public.communication_logs (staff_id);

-- 9. Payment Status Records
create table public.payment_records (
  id bigint generated always as identity primary key,
  enquiry_id bigint not null references public.enquiries (id) on delete cascade,
  amount numeric(12, 2) not null check (amount >= 0),
  currency text not null default 'USD' check (currency in ('USD', 'LKR')),
  method text not null check (method in ('bank_transfer', 'card', 'cash', 'gateway')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'refunded')),
  reference_no text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index payment_records_enquiry_id_idx on public.payment_records (enquiry_id, created_at desc);

-- 10. Tour Packages (International, Sri Lanka Inbound, Domestic LKR)
create table public.tour_packages (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  tour_type text not null check (tour_type in ('international', 'inbound', 'domestic')),
  destination text not null,
  categories text[] not null default '{}',
  duration_days integer not null check (duration_days > 0),
  duration_nights integer not null check (duration_nights >= 0),
  starting_price numeric(12, 2) not null check (starting_price >= 0),
  currency text not null default 'USD' check (currency in ('USD', 'LKR')),
  travel_dates_info text not null default 'Flexible Year-Round Departures',
  accommodation_summary text not null default '',
  transport_info text not null default '',
  itinerary jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  terms_conditions text not null default '',
  images text[] not null default '{}',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index tour_packages_type_pub_idx on public.tour_packages (tour_type, is_published);
create index tour_packages_featured_idx on public.tour_packages (is_featured) where is_published = true;

create trigger tour_packages_set_updated_at
  before update on public.tour_packages
  for each row execute function private.set_updated_at();

-- 11. Visa Countries (22+ Country Guides)
create table public.visa_countries (
  id bigint generated always as identity primary key,
  slug text not null unique,
  country_name text not null,
  region text not null check (region in ('Asia', 'Middle East', 'Europe', 'Other')),
  flag_code text not null default '',
  overview text not null default '',
  official_website_url text not null,
  supported_categories text[] not null default '{}',
  application_process jsonb not null default '[]'::jsonb,
  document_checklist text[] not null default '{}',
  government_fees_info text not null default '',
  appointment_info text not null default '',
  processing_time_info text not null default '',
  faqs jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index visa_countries_region_pub_idx on public.visa_countries (region, is_published);

create trigger visa_countries_set_updated_at
  before update on public.visa_countries
  for each row execute function private.set_updated_at();

-- 12. Vehicle Rental Fleet (with strict supplier-confirmed availability flag)
create table public.vehicles (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  category text not null check (
    category in ('car', 'suv', 'van', 'kdh', 'minibus', 'luxury', 'airport_transfer')
  ),
  seating_capacity integer not null check (seating_capacity > 0),
  luggage_capacity integer not null default 2 check (luggage_capacity >= 0),
  facilities text[] not null default '{}',
  driver_options text[] not null default '{}',
  rental_conditions text not null default '',
  daily_rate_lkr numeric(12, 2) not null default 0 check (daily_rate_lkr >= 0),
  images text[] not null default '{}',
  supplier_id bigint references public.suppliers (id) on delete set null,
  supplier_confirmed_available boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index vehicles_category_pub_idx on public.vehicles (category, is_published);
create index vehicles_supplier_id_idx on public.vehicles (supplier_id);

create trigger vehicles_set_updated_at
  before update on public.vehicles
  for each row execute function private.set_updated_at();

-- 13. Unique Travel Experiences ("Discover Sri Lanka Differently")
create table public.experiences (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  location text not null,
  duration text not null,
  summary text not null,
  description text not null,
  highlights text[] not null default '{}',
  image_url text not null default '',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index experiences_category_pub_idx on public.experiences (category, is_published);
create index experiences_featured_idx on public.experiences (is_featured) where is_published = true;

create trigger experiences_set_updated_at
  before update on public.experiences
  for each row execute function private.set_updated_at();

-- 14. Customer Testimonials & Feedback
create table public.testimonials (
  id bigint generated always as identity primary key,
  customer_name text not null,
  origin_country text not null,
  trip_type text not null,
  rating integer not null check (rating between 1 and 5),
  quote text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index testimonials_approved_idx on public.testimonials (is_approved, created_at desc);

-- 15. Frequently Asked Questions
create table public.faqs (
  id bigint generated always as identity primary key,
  category text not null default 'General',
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index faqs_pub_order_idx on public.faqs (is_published, sort_order);

-- =============================================================================
-- Explicit Grants for Data API Roles (PostgREST)
-- =============================================================================
grant usage on schema public to anon, authenticated;

-- Public read-only catalog access (further restricted by RLS)
grant select on
  public.tour_packages,
  public.visa_countries,
  public.vehicles,
  public.experiences,
  public.testimonials,
  public.faqs
to anon, authenticated;

-- Authenticated role table grants (strictly controlled by RLS policies below)
grant select, insert, update, delete on
  public.profiles,
  public.customers,
  public.suppliers,
  public.enquiries,
  public.quotations,
  public.communication_logs,
  public.payment_records,
  public.tour_packages,
  public.visa_countries,
  public.vehicles,
  public.experiences,
  public.testimonials,
  public.faqs
to authenticated;

grant usage, select on all sequences in schema public to authenticated;

-- =============================================================================
-- Row Level Security (RLS) on Every Table in `public`
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.suppliers enable row level security;
alter table public.enquiries enable row level security;
alter table public.quotations enable row level security;
alter table public.communication_logs enable row level security;
alter table public.payment_records enable row level security;
alter table public.tour_packages enable row level security;
alter table public.visa_countries enable row level security;
alter table public.vehicles enable row level security;
alter table public.experiences enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;

-- Profiles policies
create policy "profiles_select_self_or_staff"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or (select private.is_staff()));

create policy "profiles_update_self_no_role_change"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check (
    (select auth.uid()) = id
    and role = (select private.current_user_role())
  );

-- Staff-only CRM policies: customers
create policy "customers_staff_select" on public.customers for select to authenticated using ((select private.is_staff()));
create policy "customers_staff_insert" on public.customers for insert to authenticated with check ((select private.is_staff()));
create policy "customers_staff_update" on public.customers for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "customers_staff_delete" on public.customers for delete to authenticated using ((select private.is_staff()));

-- Staff-only CRM policies: suppliers
create policy "suppliers_staff_select" on public.suppliers for select to authenticated using ((select private.is_staff()));
create policy "suppliers_staff_insert" on public.suppliers for insert to authenticated with check ((select private.is_staff()));
create policy "suppliers_staff_update" on public.suppliers for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "suppliers_staff_delete" on public.suppliers for delete to authenticated using ((select private.is_staff()));

-- Staff-only CRM policies: enquiries
create policy "enquiries_staff_select" on public.enquiries for select to authenticated using ((select private.is_staff()));
create policy "enquiries_staff_insert" on public.enquiries for insert to authenticated with check ((select private.is_staff()));
create policy "enquiries_staff_update" on public.enquiries for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "enquiries_staff_delete" on public.enquiries for delete to authenticated using ((select private.is_staff()));

-- Staff-only CRM policies: quotations
create policy "quotations_staff_select" on public.quotations for select to authenticated using ((select private.is_staff()));
create policy "quotations_staff_insert" on public.quotations for insert to authenticated with check ((select private.is_staff()));
create policy "quotations_staff_update" on public.quotations for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "quotations_staff_delete" on public.quotations for delete to authenticated using ((select private.is_staff()));

-- Staff-only CRM policies: communication_logs
create policy "communication_logs_staff_select" on public.communication_logs for select to authenticated using ((select private.is_staff()));
create policy "communication_logs_staff_insert" on public.communication_logs for insert to authenticated with check ((select private.is_staff()));
create policy "communication_logs_staff_update" on public.communication_logs for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "communication_logs_staff_delete" on public.communication_logs for delete to authenticated using ((select private.is_staff()));

-- Staff-only CRM policies: payment_records
create policy "payment_records_staff_select" on public.payment_records for select to authenticated using ((select private.is_staff()));
create policy "payment_records_staff_insert" on public.payment_records for insert to authenticated with check ((select private.is_staff()));
create policy "payment_records_staff_update" on public.payment_records for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "payment_records_staff_delete" on public.payment_records for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: tour_packages
create policy "tour_packages_public_or_staff_select"
  on public.tour_packages for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));
create policy "tour_packages_staff_insert" on public.tour_packages for insert to authenticated with check ((select private.is_staff()));
create policy "tour_packages_staff_update" on public.tour_packages for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "tour_packages_staff_delete" on public.tour_packages for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: visa_countries
create policy "visa_countries_public_or_staff_select"
  on public.visa_countries for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));
create policy "visa_countries_staff_insert" on public.visa_countries for insert to authenticated with check ((select private.is_staff()));
create policy "visa_countries_staff_update" on public.visa_countries for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "visa_countries_staff_delete" on public.visa_countries for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: vehicles
create policy "vehicles_public_or_staff_select"
  on public.vehicles for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));
create policy "vehicles_staff_insert" on public.vehicles for insert to authenticated with check ((select private.is_staff()));
create policy "vehicles_staff_update" on public.vehicles for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "vehicles_staff_delete" on public.vehicles for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: experiences
create policy "experiences_public_or_staff_select"
  on public.experiences for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));
create policy "experiences_staff_insert" on public.experiences for insert to authenticated with check ((select private.is_staff()));
create policy "experiences_staff_update" on public.experiences for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "experiences_staff_delete" on public.experiences for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: testimonials (approved only for public)
create policy "testimonials_public_or_staff_select"
  on public.testimonials for select
  to anon, authenticated
  using (is_approved = true or (select private.is_staff()));
create policy "testimonials_staff_insert" on public.testimonials for insert to authenticated with check ((select private.is_staff()));
create policy "testimonials_staff_update" on public.testimonials for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "testimonials_staff_delete" on public.testimonials for delete to authenticated using ((select private.is_staff()));

-- Public catalog policies: faqs
create policy "faqs_public_or_staff_select"
  on public.faqs for select
  to anon, authenticated
  using (is_published = true or (select private.is_staff()));
create policy "faqs_staff_insert" on public.faqs for insert to authenticated with check ((select private.is_staff()));
create policy "faqs_staff_update" on public.faqs for update to authenticated using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "faqs_staff_delete" on public.faqs for delete to authenticated using ((select private.is_staff()));

-- =============================================================================
-- Storage Bucket & RLS Policies (`media` bucket — Public Read, Staff Upsert)
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "media_public_select"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

create policy "media_staff_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and (select private.is_staff()));

create policy "media_staff_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and (select private.is_staff()))
  with check (bucket_id = 'media' and (select private.is_staff()));

create policy "media_staff_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and (select private.is_staff()));
