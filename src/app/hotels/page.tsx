import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HotelsClient } from "@/components/hotels/HotelsClient";

export const metadata: Metadata = {
  title: "Hotels & Accommodation Enquiry",
  description:
    "Book Luxury Hotels, Boutique Hotels, Private Villas, Resorts, Guest Houses, Homestays, and Budget Accommodation across Sri Lanka and worldwide.",
};

export default function HotelsPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
        <img
          src="/images/intl-dubai-maldives.jpg"
          alt="Luxury hotels, villas and resorts"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="section-container relative z-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]">
            Handpicked Stays · Sri Lanka &amp; Global
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Hotels &amp; Accommodation
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
            From five-star coastal resorts and heritage tea bungalows to
            private pool villas, charming guest houses, and authentic rural
            homestays — tailored to your dates and budget.
          </p>
        </div>
      </section>

      <HotelsClient />
    </SiteShell>
  );
}
