import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { InternationalDirectoryExplorer } from "@/components/tours/InternationalDirectoryExplorer";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { INTERNATIONAL_DESTINATIONS } from "@/data/tours";
import {
  fetchInternationalDestinations,
  fetchTours,
} from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Trips Abroad — International Holidays",
  description:
    "Curated international holidays from Sri Lanka across 61 destinations in Asia, Africa, Europe, the Americas & Oceania — with flights, hotels, and visa help.",
  path: "/international-tours",
  image: "/images/intl-japan.jpg",
  imageAlt: "International holiday packages from Sri Lanka to Japan, Europe, Dubai and Maldives",
});

export const revalidate = 60;

export default async function InternationalToursPage() {
  const [initialTours, internationalDestinations] = await Promise.all([
    fetchTours({ tourType: "international" }),
    fetchInternationalDestinations(),
  ]);

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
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
              className="text-body-sm font-medium text-sun-gold"
            >
              Outbound holidays from Sri Lanka
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              Go <em className="italic text-sun-gold">further</em> from home
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Thoughtfully planned holidays across {internationalDestinations.length}{" "}
              destinations in Asia, Africa, Europe, the Americas, and Oceania —
              with flights, hotels, and visa help coordinated by one Colombo
              team.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <ToursCatalogView
        tourType="international"
        filterMode="destination"
        filterOptions={INTERNATIONAL_DESTINATIONS}
        initialTours={initialTours}
        enquiryType="tour_international"
        defaultCurrency="USD"
        customCtaTitle="Request a customised international holiday"
        customCtaSubtitle="Looking for a multi-country route, honeymoon upgrades, or specific Colombo flight dates? Tell us your idea and we will build your route."
      />

      <InternationalDirectoryExplorer destinations={internationalDestinations} />

      <RelatedServicesStrip
        paths={["/visa-services", "/flights", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
