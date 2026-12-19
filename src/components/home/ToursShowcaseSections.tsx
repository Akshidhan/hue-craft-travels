"use client";

import { SectionHeading } from "@/components/common/SectionHeading";
import { TourCard } from "@/components/tours/TourCard";
import { useToursQuery } from "@/hooks/queries/use-catalog";

export function ToursShowcaseSections() {
  const { data: international = [] } = useToursQuery({
    tourType: "international",
  });
  const { data: inbound = [] } = useToursQuery({ tourType: "inbound" });
  const { data: domestic = [] } = useToursQuery({ tourType: "domestic" });

  return (
    <>
      {/* Section 6: International Holiday Packages */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="International Holidays"
            title="Curated Global Escapes From Sri Lanka"
            subtitle="Handcrafted holidays across Japan, Singapore, Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia — with flights, hotels, and visa guidance aligned."
            actionHref="/international-tours"
            actionLabel="All International Tours"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {international.slice(0, 3).map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Sri Lanka Inbound Tourism Packages */}
      <section className="border-y border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Sri Lanka Inbound Tourism"
            title="Discover Ceylon With Local Masters"
            subtitle="Designed for international travellers seeking Sri Lanka's finest cultural kingdoms, leopard safaris, emerald tea trails, golden beaches, luxury honeymoons, and wellness retreats."
            actionHref="/sri-lanka-tours"
            actionLabel="All Sri Lanka Tours"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inbound.slice(0, 3).map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Sri Lanka Domestic Tourism Packages (LKR) */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Domestic Tourism · Priced in LKR"
            title="Memorable Island Breaks for Sri Lankan Residents"
            subtitle="Family holidays, couples' getaways, school holiday tours, senior citizen comfort tours, adventure day-trips, and corporate outings priced transparently in Sri Lankan Rupees."
            actionHref="/domestic-tours"
            actionLabel="All Domestic Packages"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {domestic.slice(0, 3).map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
