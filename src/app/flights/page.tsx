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
  title: "International Flight Ticket Booking",
  description:
    "Request competitive one-way, return, and multi-city flight quotations from Colombo and worldwide with Hue Craft Travels & Tourism's ticketing desk.",
  path: "/flights",
  image: "/images/intl-asia.jpg",
  imageAlt: "International flight booking desk in Colombo, Sri Lanka",
});

export default function FlightsPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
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
                { label: "Flight Booking", href: "/flights" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Dedicated Ticketing Desk
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              International Flight Ticket Booking
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Reliable airline ticketing for Sri Lankan outbound travellers and
              international visitors — with human routing advice, clear baggage
              rules, and visa-aligned reservations.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <Suspense
        fallback={
          <div className="section-container py-16 text-sm text-[#4E5D57]">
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
