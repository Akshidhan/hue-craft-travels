-- =============================================================================
-- Elsewhere Travels & Tours — EW-/EWQ- Reference Prefixes & Canonical USD Pricing
-- Project: elsewhere-travels (qdlhmbfxfzazlghpcind)
-- =============================================================================

-- 1. Update booking reference trigger function from HC- to EW-
-- Historical HC- booking references remain intact and valid.
create or replace function private.assign_booking_ref()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.booking_ref is null or btrim(new.booking_ref) = '' then
    new.booking_ref :=
      'EW-' ||
      to_char(now() at time zone 'Asia/Colombo', 'YYYY') ||
      '-' ||
      lpad(nextval('public.booking_ref_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

-- 2. Update quotation number trigger function from HCQ- to EWQ-
create or replace function private.assign_quote_number()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.quote_number is null or btrim(new.quote_number) = '' then
    new.quote_number :=
      'EWQ-' ||
      to_char(now() at time zone 'Asia/Colombo', 'YYYY') ||
      '-' ||
      lpad(nextval('public.quote_num_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

-- 3. Add canonical USD daily rate to vehicles (admin enters rates in USD; frontend converts live to LKR)
alter table public.vehicles
  add column if not exists daily_rate_usd numeric(12, 2) not null default 0
    check (daily_rate_usd >= 0);

-- Backfill existing vehicles using baseline 300 LKR/USD if daily_rate_usd is unset
update public.vehicles
set daily_rate_usd = round(daily_rate_lkr / 300.0, 0)
where daily_rate_usd = 0
  and daily_rate_lkr > 0;

-- 4. Normalize existing LKR tour packages to canonical USD base pricing
-- Visitors can toggle USD / LKR live in the navbar using real-time exchange rates.
update public.tour_packages
set
  starting_price = round(starting_price / 300.0, 0),
  currency = 'USD'
where currency = 'LKR'
  and starting_price > 0;

-- 5. Rebrand seeded catalog text rows from Hue Craft to elsewhere Travels & Tours
update public.testimonials
set quote = replace(replace(quote, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'), 'Hue Craft', 'elsewhere')
where quote like '%Hue Craft%';

update public.faqs
set
  question = replace(replace(question, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'), 'Hue Craft', 'elsewhere'),
  answer = replace(
    replace(
      replace(answer, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'),
      'Hue Craft',
      'elsewhere'
    ),
    'HC-2026-1001',
    'EW-2026-1001'
  )
where question like '%Hue Craft%'
   or answer like '%Hue Craft%'
   or answer like '%HC-2026-1001%';

update public.visa_countries
set faqs = replace(replace(faqs::text, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'), 'Hue Craft', 'elsewhere')::jsonb
where faqs::text like '%Hue Craft%';

update public.tour_packages
set inclusions = (
  select coalesce(
    array_agg(replace(replace(item, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'), 'Hue Craft', 'elsewhere')),
    '{}'::text[]
  )
  from unnest(inclusions) as item
)
where array_to_string(inclusions, ' ') like '%Hue Craft%';

update public.tour_packages
set exclusions = (
  select coalesce(
    array_agg(replace(replace(item, 'Hue Craft Travels & Tourism', 'elsewhere Travels & Tours'), 'Hue Craft', 'elsewhere')),
    '{}'::text[]
  )
  from unnest(exclusions) as item
)
where array_to_string(exclusions, ' ') like '%Hue Craft%';
