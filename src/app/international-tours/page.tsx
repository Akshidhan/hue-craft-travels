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
  title: "Trips Abroad — International Holidays",
  description:
    "Curated international holidays from Sri Lanka to Japan, Singapore, Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia.",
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
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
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
                { label: "Trips abroad", href: "/international-tours" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Outbound holidays from Sri Lanka
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Go <em className="italic text-[#E3B85C]">further</em> from home
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
            >
              Thoughtfully planned holidays across Japan, Singapore, Malaysia,
              Thailand, India, Maldives, Dubai, Europe, and Australia — with
              flights, hotels, and visa help coordinated by one Colombo team.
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
          customCtaTitle="Request a customised international holiday"
          customCtaSubtitle="Looking for a multi-country route, honeymoon upgrades, or specific Colombo flight dates? Tell us your idea and we will build your route."
        />
      </HydrationBoundary>

      <RelatedServicesStrip
        paths={["/visa-services", "/flights", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
