import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { SEED_TOURS } from "@/data/tours";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";
import { SEED_FEATURED_DESTINATIONS } from "@/data/featured-destinations";
import {
  SEED_EXPERIENCES,
  SEED_FAQS,
  SEED_TESTIMONIALS,
  SEED_VEHICLES,
} from "@/data/vehicles-experiences";
import type {
  Experience,
  FeaturedDestination,
  SiteFaq,
  Testimonial,
  TourPackage,
  TourType,
  Vehicle,
  VisaCountry,
  VisaRegion,
} from "@/types/domain";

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
        .select("*")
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
        .select("*")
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
        .select("*")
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
        .select("*")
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
  let rows: Vehicle[] = SEED_VEHICLES;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("vehicles")
        .select("*")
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
        .select("*")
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
        .select("*")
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
        .select("*")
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
        .select("*")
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
