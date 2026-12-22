import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { FlightBookingClient } from "@/components/flights/FlightBookingClient";

export const metadata: Metadata = {
  title: "International Flight Ticket Booking",
  description:
    "Request competitive one-way, return, and multi-city flight quotations from Colombo and worldwide with Hue Craft Travels & Tourism's ticketing desk.",
};

export default function FlightsPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <img
              src="/images/intl-asia.jpg"
              alt=""
              className="h-full w-full object-cover opacity-25"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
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
    </SiteShell>
  );
}
