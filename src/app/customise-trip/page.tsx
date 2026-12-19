import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { CustomiseTripClient } from "@/components/customise/CustomiseTripClient";

export const metadata: Metadata = {
  title: "Customise Your Trip — Personalised Itinerary Builder",
  description:
    "Design your bespoke Sri Lanka inbound, international, or domestic holiday with Hue Craft Travels & Tourism and receive a personalised itinerary and quotation.",
};

export default function CustomiseTripPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
        <img
          src="/images/sri-lanka-tea.jpg"
          alt="Customised travel planning"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="section-container relative z-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]">
            Bespoke Travel Planning
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Customise Your Trip
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
            Share your dream destinations, travel dates, budget, accommodation
            style, transport preference, and favourite activities — our team
            will reply with a handcrafted itinerary and clear quotation.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="section-container py-16 text-sm text-[#4E5D57]">
            Loading trip customiser...
          </div>
        }
      >
        <CustomiseTripClient />
      </Suspense>
    </SiteShell>
  );
}
