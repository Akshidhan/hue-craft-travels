import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { CustomiseTripClient } from "@/components/customise/CustomiseTripClient";
import {
  fetchInternationalDestinations,
  fetchSriLankaCategories,
  fetchSriLankaDestinations,
} from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Plan My Trip — Custom Itinerary Builder",
  description:
    "Tell us your idea and elsewhere Travels & Tours will plan a bespoke Sri Lanka or international route with a clear day-by-day quotation.",
  path: "/customise-trip",
  image: "/images/sri-lanka-tea.jpg",
  imageAlt: "Plan your custom Sri Lanka or global trip with elsewhere Travels & Tours",
});

export const revalidate = 60;

export default async function CustomiseTripPage() {
  const [internationalDestinations, sriLankaDestinations, sriLankaCategories] =
    await Promise.all([
      fetchInternationalDestinations(),
      fetchSriLankaDestinations(),
      fetchSriLankaCategories(),
    ]);

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/sri-lanka-tea.jpg"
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
                { label: "Plan my trip", href: "/customise-trip" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Tailor-made travel planning
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Plan <em className="italic text-[#E3B85C]">your</em> trip
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
            >
              Tell us where, when, how many people, and what you love — our
              Colombo team will reply with a day-by-day route and clear price.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <Suspense
        fallback={
          <div className="section-container py-16 text-[15px] text-[#14231C]/75">
            Loading trip planner...
          </div>
        }
      >
        <CustomiseTripClient
          internationalDestinations={internationalDestinations}
          sriLankaDestinations={sriLankaDestinations}
          sriLankaCategories={sriLankaCategories}
        />
      </Suspense>

      <RelatedServicesStrip
        paths={[
          "/sri-lanka-tours",
          "/international-tours",
          "/visa-services",
          "/vehicles",
        ]}
      />
    </SiteShell>
  );
}
