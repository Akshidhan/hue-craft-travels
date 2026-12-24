import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/home/HeroSection";
import { DeskMetricsStrip } from "@/components/home/DeskMetricsStrip";
import { CompanyCapabilitiesShowcase } from "@/components/home/CompanyCapabilitiesShowcase";
import { VisaSpotlightSection } from "@/components/home/VisaSpotlightSection";
import { FlightBookingBanner } from "@/components/home/FlightBookingBanner";
import { ToursShowcaseSections } from "@/components/home/ToursShowcaseSections";
import { VehicleRentalPreview } from "@/components/home/VehicleRentalPreview";
import { FeaturedDestinationsGrid } from "@/components/home/FeaturedDestinationsGrid";
import { UniqueExperiencesSection } from "@/components/home/UniqueExperiencesSection";
import {
  ClosingCtaBand,
  TrustAndClosingSections,
} from "@/components/home/TrustAndClosingSections";
import { FaqPageJsonLd } from "@/components/seo/JsonLd";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";
import { SEED_TESTIMONIALS } from "@/data/vehicles-experiences";
import {
  fetchExperiences,
  fetchFaqs,
  fetchFeaturedDestinations,
  fetchTestimonials,
  fetchTours,
  fetchVehicles,
  fetchVisaCountries,
} from "@/lib/data/catalog";

export const metadata: Metadata = buildPageMetadata({
  title: "elsewhere Travels & Tours | Private Sri Lanka Tours, Trips Abroad & Visas",
  description:
    "Private tours across Sri Lanka, holidays around the world, 22-country visa guidance, flight booking, curated hotels & private chauffeur vehicles — planned by one team in Colombo.",
  path: "/",
  absoluteTitle: true,
});

export const revalidate = 60;

export default async function HomePage() {
  const queryClient = getQueryClient();

  const [
    international,
    inbound,
    domestic,
    allVisaCountries,
    featuredDestinations,
    vehicles,
    allExperiences,
    testimonials,
    faqs,
  ] = await Promise.all([
    fetchTours({ tourType: "international" }),
    fetchTours({ tourType: "inbound" }),
    fetchTours({ tourType: "domestic" }),
    fetchVisaCountries(),
    fetchFeaturedDestinations(),
    fetchVehicles(),
    fetchExperiences(),
    fetchTestimonials(),
    fetchFaqs(),
  ]);

  const featuredExperiences = allExperiences.filter((exp) => exp.is_featured);
  const seedCustomerNames = new Set(
    SEED_TESTIMONIALS.map((item) => item.customer_name.toLowerCase())
  );
  const sampleTestimonialIds = testimonials
    .filter((item) => seedCustomerNames.has(item.customer_name.toLowerCase()))
    .map((item) => item.id);

  queryClient.setQueryData(
    queryKeys.visas.list({ region: "Asia" }),
    allVisaCountries.filter((country) => country.region === "Asia")
  );
  queryClient.setQueryData(
    queryKeys.featuredDestinations.list(),
    featuredDestinations
  );

  return (
    <SiteShell closingBanner={<ClosingCtaBand />}>
      <FaqPageJsonLd faqs={faqs} />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <HeroSection />
        <CompanyCapabilitiesShowcase visaCountryCount={allVisaCountries.length} />
        <DeskMetricsStrip visaCountryCount={allVisaCountries.length} />
        <ToursShowcaseSections
          international={international}
          inbound={inbound}
          domestic={domestic}
        />
        <VisaSpotlightSection totalCountries={allVisaCountries.length} />
        <FlightBookingBanner />
        <VehicleRentalPreview vehicles={vehicles} />
        <FeaturedDestinationsGrid initialDestinations={featuredDestinations} />
        <UniqueExperiencesSection
          experiences={featuredExperiences}
          totalCount={allExperiences.length}
        />
        <TrustAndClosingSections
          testimonials={testimonials}
          sampleTestimonialIds={sampleTestimonialIds}
          visaCountryCount={allVisaCountries.length}
          faqs={faqs}
        />
      </HydrationBoundary>
    </SiteShell>
  );
}
