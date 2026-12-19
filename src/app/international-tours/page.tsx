import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { INTERNATIONAL_DESTINATIONS } from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";

export const metadata: Metadata = {
  title: "International Tour Packages",
  description:
    "Curated international holiday packages from Sri Lanka to Japan, Singapore, Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia.",
};

export const revalidate = 60;

export default async function InternationalToursPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.tours.list({ tourType: "international" }),
    queryFn: () => fetchTours({ tourType: "international" }),
  });

  return (
    <SiteShell>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
        <img
          src="/images/intl-japan.jpg"
          alt="International travel destinations"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="section-container relative z-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]">
            Outbound Holidays From Sri Lanka
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            International Tour Packages
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
            Explore thoughtfully curated itineraries across Japan, Singapore,
            Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia —
            complete with flight ticketing, visa guidance, and handpicked stays.
          </p>
        </div>
      </section>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ToursCatalogView
          tourType="international"
          filterMode="destination"
          filterOptions={INTERNATIONAL_DESTINATIONS}
          enquiryType="tour_international"
          defaultCurrency="USD"
          customCtaTitle="Request a Customised International Package"
          customCtaSubtitle="Looking for a multi-country route, special honeymoon upgrades, or specific Colombo flight dates? Our outbound team builds custom global holidays to match your exact dates and budget."
        />
      </HydrationBoundary>
    </SiteShell>
  );
}
