import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { DOMESTIC_TOUR_CATEGORIES } from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";

export const metadata: Metadata = {
  title: "Domestic Sri Lanka Tours (LKR)",
  description:
    "Holiday packages in Sri Lankan Rupees (LKR) for Sri Lankan families, couples, honeymooners, school holidays, senior citizens, corporate outings, and weekend trips.",
};

export const revalidate = 60;

export default async function DomesticToursPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.tours.list({ tourType: "domestic" }),
    queryFn: () => fetchTours({ tourType: "domestic" }),
  });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <img
              src="/images/sri-lanka-ella.jpg"
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Exclusively for Sri Lankan Customers · LKR Rates
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Domestic Tourism Packages
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Discover your own island in comfort — family breaks, couples&apos;
              escapes, honeymoon suites, school holiday adventures, senior citizen
              comfort tours, one-day thrills, and corporate outings priced in LKR.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ToursCatalogView
          tourType="domestic"
          filterMode="category"
          filterOptions={DOMESTIC_TOUR_CATEGORIES}
          enquiryType="tour_domestic"
          defaultCurrency="LKR"
          showPrivateGroupToggle
          customCtaTitle="Plan a Private Family Trip or Corporate Outing in LKR"
          customCtaSubtitle="Need a weekend villa break, school holiday bus tour, or a 100-person company retreat? Request a fast LKR proposal for private or group departures."
        />
      </HydrationBoundary>
    </SiteShell>
  );
}
