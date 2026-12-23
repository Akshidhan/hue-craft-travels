import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { CustomiseTripClient } from "@/components/customise/CustomiseTripClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Customise Your Trip — Bespoke Itinerary Builder",
  description:
    "Design your bespoke Sri Lanka inbound, international, or domestic holiday with Hue Craft Travels & Tourism and receive a tailored itinerary and quote.",
  path: "/customise-trip",
  image: "/images/sri-lanka-tea.jpg",
  imageAlt: "Customise your Sri Lanka or global trip with Hue Craft",
});

export default function CustomiseTripPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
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
                { label: "Customise Your Trip", href: "/customise-trip" },
              ]}
            />
            <p
              data-hero-support
              className="text-sm font-medium text-[#E0B764]"
            >
              Bespoke Travel Planning
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Customise Your Trip
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base"
            >
              Share your destinations, travel dates, budget, accommodation
              style, transport preference, and favourite activities, and our
              team will reply with a tailored itinerary and written quotation.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <Suspense
        fallback={
          <div className="section-container py-16 text-sm text-[#4E5D57]">
            Loading trip customiser...
          </div>
        }
      >
        <CustomiseTripClient />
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
