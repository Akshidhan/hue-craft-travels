import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { CustomiseTripClient } from "@/components/customise/CustomiseTripClient";

export const metadata: Metadata = {
  title: "Customise Your Trip | Personalised Itinerary Builder",
  description:
    "Design your bespoke Sri Lanka inbound, international, or domestic holiday with Hue Craft Travels & Tourism and receive a personalised itinerary and quotation.",
};

export default function CustomiseTripPage() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
        <Image
          src="/images/sri-lanka-tea.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="section-container relative z-10 max-w-3xl">
          <p className="text-sm font-medium text-[#E0B764]">
            Bespoke Travel Planning
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Customise Your Trip
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base">
            Share your destinations, travel dates, budget, accommodation style,
            transport preference, and favourite activities, and our team will
            reply with a tailored itinerary and written quotation.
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
