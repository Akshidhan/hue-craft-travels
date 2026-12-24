import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { SEED_TOURS } from "@/data/tours";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";
import { SEED_FEATURED_DESTINATIONS } from "@/data/featured-destinations";
import {
  SEED_INTERNATIONAL_DESTINATIONS,
  SEED_SRI_LANKA_CATEGORIES,
  SEED_SRI_LANKA_CATEGORY_PLACES,
  SEED_SRI_LANKA_DESTINATIONS,
} from "@/data/destinations-catalogue";
import {
  SEED_EXPERIENCES,
  SEED_FAQS,
  SEED_TESTIMONIALS,
  SEED_VEHICLES,
} from "@/data/vehicles-experiences";
import type {
  Experience,
  FeaturedDestination,
  InternationalDestinationRecord,
  SiteFaq,
  SriLankaCategoryPlaceRecord,
  SriLankaCategoryRecord,
  SriLankaDestinationRecord,
  Testimonial,
  TourPackage,
  TourType,
  Vehicle,
  VisaCountry,
  VisaRegion,
} from "@/types/domain";

// Explicit public column projections — never expose internal foreign keys (e.g. supplier_id)
const PUBLIC_TOUR_COLUMNS =
  "id, slug, title, tour_type, destination, categories, duration_days, duration_nights, starting_price, currency, travel_dates_info, accommodation_summary, transport_info, itinerary, inclusions, exclusions, terms_conditions, images, is_featured, is_published";

const PUBLIC_VISA_COLUMNS =
  "id, slug, country_name, region, flag_code, overview, official_website_url, supported_categories, application_process, document_checklist, government_fees_info, appointment_info, processing_time_info, faqs, bg_image_url, subject_image_url, is_published";

const PUBLIC_VEHICLE_COLUMNS =
  "id, slug, name, category, seating_capacity, luggage_capacity, facilities, driver_options, rental_conditions, daily_rate_usd, daily_rate_lkr, images, supplier_confirmed_available, is_published";

const PUBLIC_EXPERIENCE_COLUMNS =
  "id, slug, title, category, location, duration, summary, description, highlights, image_url, is_featured, is_published";

const PUBLIC_TESTIMONIAL_COLUMNS =
  "id, customer_name, origin_country, trip_type, rating, quote, is_approved, created_at";

const PUBLIC_FAQ_COLUMNS =
  "id, category, question, answer, sort_order, is_published";

const PUBLIC_FEATURED_DESTINATION_COLUMNS =
  "id, slug, name, region, highlight, href, bg_image_url, subject_image_url, is_large, sort_order, is_published";

const PUBLIC_INTERNATIONAL_DESTINATION_COLUMNS =
  "id, slug, country_name, continent, sort_order, is_published";

const PUBLIC_SRI_LANKA_DESTINATION_COLUMNS =
  "id, slug, name, province, secondary_province, highlight, sort_order, is_published";

const PUBLIC_SRI_LANKA_CATEGORY_COLUMNS =
  "id, slug, name, place_column_label, detail_column_label, advisory_note, sort_order, is_published";

// Explicit public projection — NEVER selects private staff_note
const PUBLIC_SRI_LANKA_CATEGORY_PLACE_COLUMNS =
  "id, category_slug, place_name, highlights, best_months, is_available, sort_order, is_published";

export interface TourFilters {
  tourType?: TourType | string;
  destination?: string;
  category?: string;
  featured?: boolean;
}

export async function fetchTours(filters?: TourFilters): Promise<TourPackage[]> {
  let rows: TourPackage[] = SEED_TOURS;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      let query = supabase
        .from("tour_packages")
        .select(PUBLIC_TOUR_COLUMNS)
        .eq("is_published", true)
        .order("is_featured", { ascending: false })
        .order("id", { ascending: true });

      if (filters?.tourType) {
        query = query.eq("tour_type", filters.tourType);
      }
      if (filters?.featured) {
        query = query.eq("is_featured", true);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        rows = data as unknown as TourPackage[];
      }
    } catch {
      // Fall back gracefully to typed seed catalog until DB is migrated & seeded
    }
  }

  return rows.filter((tour) => {
    if (filters?.tourType && tour.tour_type !== filters.tourType) return false;
    if (filters?.featured && !tour.is_featured) return false;
    if (
      filters?.destination &&
      filters.destination !== "all" &&
      !tour.destination.toLowerCase().includes(filters.destination.toLowerCase())
    ) {
      return false;
    }
    if (
      filters?.category &&
      filters.category !== "all" &&
      !tour.categories.some(
        (c) => c.toLowerCase() === filters.category!.toLowerCase()
      )
    ) {
      return false;
    }
    return true;
  });
}

export async function fetchTourBySlug(slug: string): Promise<TourPackage | null> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("tour_packages")
        .select(PUBLIC_TOUR_COLUMNS)
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (!error && data) {
        return data as unknown as TourPackage;
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_TOURS.find((t) => t.slug === slug) ?? null;
}

export async function fetchVisaCountries(filters?: {
  region?: VisaRegion | string;
  search?: string;
}): Promise<VisaCountry[]> {
  let rows: VisaCountry[] = SEED_VISA_COUNTRIES;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("visa_countries")
        .select(PUBLIC_VISA_COLUMNS)
        .eq("is_published", true)
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        rows = data as unknown as VisaCountry[];
      }
    } catch {
      // Fallback below
    }
  }

  return rows.filter((country) => {
    if (
      filters?.region &&
      filters.region !== "All" &&
      country.region.toLowerCase() !== filters.region.toLowerCase()
    ) {
      return false;
    }
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      return (
        country.country_name.toLowerCase().includes(q) ||
        country.region.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export async function fetchVisaCountryBySlug(
  slug: string
): Promise<VisaCountry | null> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("visa_countries")
        .select(PUBLIC_VISA_COLUMNS)
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (!error && data) {
        return data as unknown as VisaCountry;
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_VISA_COUNTRIES.find((v) => v.slug === slug) ?? null;
}

export async function fetchVehicles(filters?: {
  category?: string;
}): Promise<Vehicle[]> {
  let rows: Vehicle[] = SEED_VEHICLES.map(
    ({ supplier_id: _omitted, ...publicFields }) => publicFields
  );

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("vehicles")
        .select(PUBLIC_VEHICLE_COLUMNS)
        .eq("is_published", true)
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        rows = data as unknown as Vehicle[];
      }
    } catch {
      // Fallback below
    }
  }

  if (filters?.category && filters.category !== "all") {
    return rows.filter((v) => v.category === filters.category);
  }
  return rows;
}

export async function fetchExperiences(filters?: {
  category?: string;
  featured?: boolean;
}): Promise<Experience[]> {
  let rows: Experience[] = SEED_EXPERIENCES;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("experiences")
        .select(PUBLIC_EXPERIENCE_COLUMNS)
        .eq("is_published", true)
        .order("is_featured", { ascending: false })
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        rows = data as unknown as Experience[];
      }
    } catch {
      // Fallback below
    }
  }

  return rows.filter((exp) => {
    if (filters?.featured && !exp.is_featured) return false;
    if (
      filters?.category &&
      filters.category !== "all" &&
      exp.category.toLowerCase() !== filters.category.toLowerCase()
    ) {
      return false;
    }
    return true;
  });
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("testimonials")
        .select(PUBLIC_TESTIMONIAL_COLUMNS)
        .eq("is_approved", true)
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data as unknown as Testimonial[];
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_TESTIMONIALS;
}

export async function fetchFaqs(category?: string): Promise<SiteFaq[]> {
  let rows: SiteFaq[] = SEED_FAQS;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("faqs")
        .select(PUBLIC_FAQ_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        rows = data as unknown as SiteFaq[];
      }
    } catch {
      // Fallback below
    }
  }

  if (category && category !== "all") {
    return rows.filter(
      (f) => f.category.toLowerCase() === category.toLowerCase()
    );
  }
  return rows;
}

export async function fetchFeaturedDestinations(): Promise<
  FeaturedDestination[]
> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("featured_destinations")
        .select(PUBLIC_FEATURED_DESTINATION_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as FeaturedDestination[];
      }
    } catch {
      // Fall back cleanly to typed seed destinations until DB is migrated & seeded
    }
  }
  return SEED_FEATURED_DESTINATIONS;
}

export async function fetchInternationalDestinations(): Promise<
  InternationalDestinationRecord[]
> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("international_destinations")
        .select(PUBLIC_INTERNATIONAL_DESTINATION_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("country_name", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as InternationalDestinationRecord[];
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_INTERNATIONAL_DESTINATIONS;
}

export async function fetchSriLankaDestinations(): Promise<
  SriLankaDestinationRecord[]
> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("sri_lanka_destinations")
        .select(PUBLIC_SRI_LANKA_DESTINATION_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("name", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as SriLankaDestinationRecord[];
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_SRI_LANKA_DESTINATIONS;
}

export async function fetchSriLankaCategories(): Promise<
  SriLankaCategoryRecord[]
> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("sri_lanka_categories")
        .select(PUBLIC_SRI_LANKA_CATEGORY_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as SriLankaCategoryRecord[];
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_SRI_LANKA_CATEGORIES;
}

export async function fetchSriLankaCategoryPlaces(): Promise<
  SriLankaCategoryPlaceRecord[]
> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("sri_lanka_category_places")
        .select(PUBLIC_SRI_LANKA_CATEGORY_PLACE_COLUMNS)
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as SriLankaCategoryPlaceRecord[];
      }
    } catch {
      // Fallback below
    }
  }
  return SEED_SRI_LANKA_CATEGORY_PLACES.map(
    ({ staff_note: _privateNote, ...publicFields }) => publicFields
  );
}
