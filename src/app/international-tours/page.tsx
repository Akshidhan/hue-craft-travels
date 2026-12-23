import type { Metadata } from "next";
import Image from "next/image";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { INTERNATIONAL_DESTINATIONS } from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "International Tour Packages",
  description:
    "Curated international holiday packages from Sri Lanka to Japan, Singapore, Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia.",
  path: "/international-tours",
  image: "/images/intl-japan.jpg",
  imageAlt: "International holiday packages from Sri Lanka to Japan, Europe, Dubai and Maldives",
});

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
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/intl-japan.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-30"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "International Tours", href: "/international-tours" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Outbound Holidays From Sri Lanka
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              International Tour Packages
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Explore thoughtfully curated itineraries across Japan, Singapore,
              Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia —
              complete with flight ticketing, visa guidance, and handpicked stays.
            </p>
          </div>
        </section>
      </HeroChoreography>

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

      <RelatedServicesStrip
        paths={["/visa-services", "/flights", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
