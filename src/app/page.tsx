import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { QuickEnquirySection } from "@/components/home/QuickEnquirySection";
import { VisaSpotlightSection } from "@/components/home/VisaSpotlightSection";
import { FlightBookingBanner } from "@/components/home/FlightBookingBanner";
import { ToursShowcaseSections } from "@/components/home/ToursShowcaseSections";
import { VehicleRentalPreview } from "@/components/home/VehicleRentalPreview";
import { FeaturedDestinationsGrid } from "@/components/home/FeaturedDestinationsGrid";
import { UniqueExperiencesSection } from "@/components/home/UniqueExperiencesSection";
import { TrustAndClosingSections } from "@/components/home/TrustAndClosingSections";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import {
  fetchExperiences,
  fetchFaqs,
  fetchTestimonials,
  fetchTours,
  fetchVehicles,
  fetchVisaCountries,
} from "@/lib/data/catalog";

export const revalidate = 60;

export default async function HomePage() {
  const queryClient = getQueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: queryKeys.tours.list({ tourType: "international" }),
      queryFn: () => fetchTours({ tourType: "international" }),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.tours.list({ tourType: "inbound" }),
      queryFn: () => fetchTours({ tourType: "inbound" }),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.tours.list({ tourType: "domestic" }),
      queryFn: () => fetchTours({ tourType: "domestic" }),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.visas.list({ region: "Asia" }),
      queryFn: () => fetchVisaCountries({ region: "Asia" }),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.vehicles.list({}),
      queryFn: () => fetchVehicles(),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.experiences.list({ featured: true }),
      queryFn: () => fetchExperiences({ featured: true }),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.testimonials.approved(),
      queryFn: () => fetchTestimonials(),
    }),
    queryClient.prefetchQuery({
      queryKey: queryKeys.faqs.list(),
      queryFn: () => fetchFaqs(),
    }),
  ]);

  return (
    <SiteShell>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <HeroSection />
        <CompanyIntroSection />
        <QuickEnquirySection />
        <VisaSpotlightSection />
        <FlightBookingBanner />
        <ToursShowcaseSections />
        <VehicleRentalPreview />
        <FeaturedDestinationsGrid />
        <UniqueExperiencesSection />
        <TrustAndClosingSections />
      </HydrationBoundary>
    </SiteShell>
  );
}
