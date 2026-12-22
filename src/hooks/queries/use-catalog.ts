"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import type {
  Experience,
  FeaturedDestination,
  SiteFaq,
  Testimonial,
  TourPackage,
  Vehicle,
  VisaCountry,
} from "@/types/domain";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function useToursQuery(filters?: {
  tourType?: string;
  destination?: string;
  category?: string;
  featured?: boolean;
}) {
  const params = new URLSearchParams();
  if (filters?.tourType) params.set("tourType", filters.tourType);
  if (filters?.destination && filters.destination !== "all") {
    params.set("destination", filters.destination);
  }
  if (filters?.category && filters.category !== "all") {
    params.set("category", filters.category);
  }
  if (filters?.featured) params.set("featured", "true");

  const qs = params.toString();
  return useQuery({
    queryKey: queryKeys.tours.list(filters),
    queryFn: () =>
      fetchJson<TourPackage[]>(`/api/catalog/tours${qs ? `?${qs}` : ""}`),
  });
}

export function useVisaCountriesQuery(filters?: {
  region?: string;
  search?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.region && filters.region !== "All") {
    params.set("region", filters.region);
  }
  if (filters?.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  const qs = params.toString();
  return useQuery({
    queryKey: queryKeys.visas.list(filters),
    queryFn: () =>
      fetchJson<VisaCountry[]>(`/api/catalog/visas${qs ? `?${qs}` : ""}`),
  });
}

export function useVehiclesQuery(category?: string) {
  const params = new URLSearchParams();
  if (category && category !== "all") params.set("category", category);
  const qs = params.toString();

  return useQuery({
    queryKey: queryKeys.vehicles.list({ category }),
    queryFn: () =>
      fetchJson<Vehicle[]>(`/api/catalog/vehicles${qs ? `?${qs}` : ""}`),
  });
}

export function useExperiencesQuery(filters?: {
  category?: string;
  featured?: boolean;
}) {
  const params = new URLSearchParams();
  if (filters?.category && filters.category !== "all") {
    params.set("category", filters.category);
  }
  if (filters?.featured) params.set("featured", "true");
  const qs = params.toString();

  return useQuery({
    queryKey: queryKeys.experiences.list(filters),
    queryFn: () =>
      fetchJson<Experience[]>(
        `/api/catalog/experiences${qs ? `?${qs}` : ""}`
      ),
  });
}

export function useTestimonialsQuery() {
  return useQuery({
    queryKey: queryKeys.testimonials.approved(),
    queryFn: () => fetchJson<Testimonial[]>("/api/catalog/testimonials"),
  });
}

export function useFaqsQuery(category?: string) {
  const params = new URLSearchParams();
  if (category && category !== "all") params.set("category", category);
  const qs = params.toString();

  return useQuery({
    queryKey: queryKeys.faqs.list(category),
    queryFn: () =>
      fetchJson<SiteFaq[]>(`/api/catalog/faqs${qs ? `?${qs}` : ""}`),
  });
}

export function useFeaturedDestinationsQuery() {
  return useQuery({
    queryKey: queryKeys.featuredDestinations.list(),
    queryFn: () =>
      fetchJson<FeaturedDestination[]>("/api/catalog/featured-destinations"),
  });
}

export interface SubmitEnquiryResponse {
  ok: boolean;
  bookingRef: string;
  message: string;
}

export function useSubmitEnquiryMutation() {
  return useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not submit your enquiry. Please try again.");
      }
      return data as SubmitEnquiryResponse;
    },
  });
}

export function useSubmitFeedbackMutation() {
  return useMutation({
    mutationFn: async (payload: {
      customer_name: string;
      origin_country: string;
      trip_type: string;
      rating: number;
      quote: string;
      website?: string;
    }) => {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not submit feedback.");
      }
      return data as { ok: boolean; message: string };
    },
  });
}
