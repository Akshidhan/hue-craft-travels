import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { FlightBookingClient } from "@/components/flights/FlightBookingClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "International Flight Booking",
  description:
    "Request one-way, return, and multi-city flight quotations from Colombo and worldwide with elsewhere Travels & Tours' ticketing desk.",
  path: "/flights",
  image: "/images/intl-asia.jpg",
  imageAlt: "International flight booking desk in Colombo, Sri Lanka",
});

export default function FlightsPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/intl-asia.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-25"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Flights", href: "/flights" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Dedicated Colombo ticketing desk
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Flights with <em className="italic text-[#E3B85C]">human</em> care
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
            >
              Reliable airline ticketing for Sri Lankan outbound travellers and
              international visitors — with clear routing advice, baggage rules,
              and visa-aligned reservations.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <Suspense
        fallback={
          <div className="section-container py-16 text-[15px] text-[#14231C]/75">
            Loading flight enquiry form...
          </div>
        }
      >
        <FlightBookingClient />
      </Suspense>

      <RelatedServicesStrip
        paths={[
          "/visa-services",
          "/international-tours",
          "/hotels",
          "/vehicles",
        ]}
      />
    </SiteShell>
  );
}
