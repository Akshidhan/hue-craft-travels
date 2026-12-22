import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { HotelsClient } from "@/components/hotels/HotelsClient";

export const metadata: Metadata = {
  title: "Hotels & Accommodation Enquiry",
  description:
    "Book Luxury Hotels, Boutique Hotels, Private Villas, Resorts, Guest Houses, Homestays, and Budget Accommodation across Sri Lanka and worldwide.",
};

export default function HotelsPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <img
              src="/images/intl-dubai-maldives.jpg"
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Handpicked Stays · Sri Lanka &amp; Global
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Hotels &amp; Accommodation
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              From five-star coastal resorts and heritage tea bungalows to
              private pool villas, charming guest houses, and authentic rural
              homestays — tailored to your dates and budget.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HotelsClient />
    </SiteShell>
  );
}
