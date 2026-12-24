import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  enquirySubmissionSchema,
  feedbackSubmissionSchema,
  formatBookingReferencePreview,
  getVehicleAvailabilityDisplay,
  isLikelySpam,
} from "./enquiries";
import { SEED_VISA_COUNTRIES } from "@/data/visa-countries";
import { SEED_FEATURED_DESTINATIONS } from "@/data/featured-destinations";
import {
  CONTINENTS,
  SEED_INTERNATIONAL_DESTINATIONS,
  SEED_SRI_LANKA_CATEGORIES,
  SEED_SRI_LANKA_CATEGORY_PLACES,
  SEED_SRI_LANKA_DESTINATIONS,
  SRI_LANKA_PROVINCES,
} from "@/data/destinations-catalogue";
import {
  INTERNATIONAL_DESTINATIONS,
  SEED_TOURS,
  SRI_LANKA_DESTINATIONS,
} from "@/data/tours";
import {
  SEED_EXPERIENCES,
  SEED_VEHICLES,
} from "@/data/vehicles-experiences";

describe("Enquiry & Feedback Validation", () => {
  it("accepts a valid custom_trip enquiry", () => {
    const res = enquirySubmissionSchema.safeParse({
      enquiry_type: "custom_trip",
      full_name: "Kasun Perera",
      email: "kasun@example.com",
      phone: "+94 77 123 4567",
      preferred_currency: "LKR",
      details: { destination: "Ella & Mirissa", travellers: 4 },
    });
    expect(res.success).toBe(true);
  });

  it("rejects invalid email and missing name", () => {
    const res = enquirySubmissionSchema.safeParse({
      enquiry_type: "flight",
      full_name: "A",
      email: "not-an-email",
      phone: "123",
    });
    expect(res.success).toBe(false);
  });

  it("validates customer feedback rating bounds", () => {
    expect(
      feedbackSubmissionSchema.safeParse({
        customer_name: "Emma",
        origin_country: "UK",
        trip_type: "Sri Lanka Honeymoon",
        rating: 5,
        quote: "An unforgettable tailor-made journey through Ceylon.",
      }).success
    ).toBe(true);

    expect(
      feedbackSubmissionSchema.safeParse({
        customer_name: "Emma",
        origin_country: "UK",
        trip_type: "Tour",
        rating: 7,
        quote: "Rating above 5 should fail validation.",
      }).success
    ).toBe(false);
  });
});

describe("Anti-Spam, Booking Ref & Vehicle Availability Business Rules", () => {
  it("flags populated honeypot submissions without falsely blocking fast autofill users", () => {
    expect(isLikelySpam({ website: "http://spam.bot" })).toBe(true);
    expect(isLikelySpam({ website: "", form_loaded_at: Date.now() - 100 })).toBe(false);
    expect(isLikelySpam({ website: "", form_loaded_at: Date.now() - 5000 })).toBe(false);
  });

  it("formats elsewhere booking references cleanly", () => {
    expect(formatBookingReferencePreview(1001, 2026)).toBe("EW-2026-1001");
  });

  it("enforces strict supplier-confirmed vehicle availability display", () => {
    const confirmed = getVehicleAvailabilityDisplay(true);
    expect(confirmed.showLiveAvailableBadge).toBe(true);
    expect(confirmed.label).toContain("Supplier Confirmed");

    const unconfirmed = getVehicleAvailabilityDisplay(false);
    expect(unconfirmed.showLiveAvailableBadge).toBe(false);
    expect(unconfirmed.label.toLowerCase()).toContain("on request");
  });
});

describe("elsewhere Requirements Catalog Integrity", () => {
  it("includes all 22 required Visa Countries across 4 regions", () => {
    expect(SEED_VISA_COUNTRIES).toHaveLength(22);
    const regions = new Set(SEED_VISA_COUNTRIES.map((c) => c.region));
    expect(regions).toEqual(new Set(["Asia", "Middle East", "Europe", "Other"]));
    for (const country of SEED_VISA_COUNTRIES) {
      expect(country.official_website_url).toMatch(/^https?:\/\//);
      expect(country.document_checklist.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("includes all 9 required International destinations", () => {
    const intlTours = SEED_TOURS.filter((t) => t.tour_type === "international");
    for (const dest of INTERNATIONAL_DESTINATIONS) {
      expect(intlTours.some((t) => t.destination === dest)).toBe(true);
    }
  });

  it("stores domestic tours & vehicles in fixed LKR and inbound/international tours in USD", () => {
    const domestic = SEED_TOURS.filter((t) => t.tour_type === "domestic");
    const usdTours = SEED_TOURS.filter((t) => t.tour_type !== "domestic");
    expect(domestic.length).toBeGreaterThanOrEqual(6);
    for (const tour of domestic) {
      expect(tour.currency).toBe("LKR");
      expect(tour.starting_price).toBeGreaterThan(0);
    }
    for (const tour of usdTours) {
      expect(tour.currency).toBe("USD");
      expect(tour.starting_price).toBeGreaterThan(0);
    }
    for (const vehicle of SEED_VEHICLES) {
      expect(vehicle.daily_rate_lkr).toBeGreaterThan(0);
    }
  });

  it("includes all 12 Sri Lanka featured destinations, 12 experiences, and 7 vehicle categories", () => {
    expect(SRI_LANKA_DESTINATIONS).toHaveLength(12);
    expect(SEED_EXPERIENCES).toHaveLength(12);
    const vehicleCategories = new Set(SEED_VEHICLES.map((v) => v.category));
    expect(vehicleCategories.size).toBe(7);
  });

  it("provides valid on-disk images for all seeded featured destinations, tours, vehicles, experiences, and visa countries", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(SEED_FEATURED_DESTINATIONS.length).toBeGreaterThanOrEqual(5);
    for (const dest of SEED_FEATURED_DESTINATIONS) {
      expect(dest.bg_image_url).toBeTruthy();
      if (dest.bg_image_url.startsWith("/")) {
        expect(existsSync(path.join(publicDir, dest.bg_image_url))).toBe(true);
      }
      if (dest.subject_image_url && dest.subject_image_url.startsWith("/")) {
        expect(existsSync(path.join(publicDir, dest.subject_image_url))).toBe(true);
      }
    }
    for (const country of SEED_VISA_COUNTRIES) {
      expect(country.bg_image_url).toBeTruthy();
      if (country.bg_image_url.startsWith("/")) {
        expect(existsSync(path.join(publicDir, country.bg_image_url))).toBe(true);
      }
    }
    for (const tour of SEED_TOURS) {
      for (const img of tour.images) {
        if (img.startsWith("/")) {
          expect(existsSync(path.join(publicDir, img))).toBe(true);
        }
      }
    }
    for (const vehicle of SEED_VEHICLES) {
      for (const img of vehicle.images) {
        if (img.startsWith("/")) {
          expect(existsSync(path.join(publicDir, img))).toBe(true);
        }
      }
    }
    for (const exp of SEED_EXPERIENCES) {
      if (exp.image_url.startsWith("/")) {
        expect(existsSync(path.join(publicDir, exp.image_url))).toBe(true);
      }
    }
    expect(existsSync(path.join(publicDir, "/brand/loader-cream.webp"))).toBe(true);
    expect(existsSync(path.join(publicDir, "/brand/icon-cream.svg"))).toBe(true);
  });

  it("includes full 6-continent international catalogue, 9-province Sri Lanka directory, and 18 clean Sri Lanka categories", () => {
    expect(SEED_INTERNATIONAL_DESTINATIONS.length).toBe(61);
    const continents = new Set(SEED_INTERNATIONAL_DESTINATIONS.map((d) => d.continent));
    expect(continents).toEqual(new Set(CONTINENTS));
    expect(SEED_INTERNATIONAL_DESTINATIONS.some((d) => d.country_name === "Japan")).toBe(true);
    expect(SEED_INTERNATIONAL_DESTINATIONS.some((d) => d.country_name === "Dubai (UAE)")).toBe(true);

    expect(SEED_SRI_LANKA_DESTINATIONS.length).toBe(95);
    const provinces = new Set(SEED_SRI_LANKA_DESTINATIONS.map((d) => d.province));
    expect(provinces).toEqual(new Set(SRI_LANKA_PROVINCES));

    expect(SEED_SRI_LANKA_CATEGORIES.length).toBe(18);
    expect(SEED_SRI_LANKA_CATEGORY_PLACES.length).toBeGreaterThanOrEqual(210);

    // Strip all author '*' markers from public-facing copy
    for (const entry of SEED_SRI_LANKA_CATEGORY_PLACES) {
      expect(entry.place_name.includes("*")).toBe(false);
      expect(entry.highlights.includes("*")).toBe(false);
    }

    // Operational safeguards: Kandy-Ella train marked unavailable & Pinnawala has private staff_note
    const kandyElla = SEED_SRI_LANKA_CATEGORY_PLACES.find(
      (e) => e.category_slug === "scenic-train-journeys" && e.place_name === "Kandy to Ella"
    );
    expect(kandyElla?.is_available).toBe(false);
    expect(kandyElla?.staff_note).toBeTruthy();

    const pinnawala = SEED_SRI_LANKA_CATEGORY_PLACES.find(
      (e) => e.category_slug === "family-holidays" && e.place_name === "Pinnawala Elephant Orphanage"
    );
    expect(pinnawala?.staff_note).toBeTruthy();
  });
});
