import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import { TourCard } from "@/components/tours/TourCard";
import type { TourPackage } from "@/types/domain";

interface ToursShowcaseSectionsProps {
  international: TourPackage[];
  inbound: TourPackage[];
  domestic: TourPackage[];
}

export function ToursShowcaseSections({
  international,
  inbound,
  domestic,
}: ToursShowcaseSectionsProps) {
  return (
    <>
      {/* Section 6: International Holiday Packages */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="International Holidays"
            title="Outbound Holidays From Sri Lanka"
            subtitle="Holidays across Japan, Singapore, Malaysia, Thailand, India, Maldives, Dubai, Europe, and Australia, with flights, hotels, and visa guidance aligned."
            actionHref="/international-tours"
            actionLabel="All International Tours"
          />
          {international.length > 0 ? (
            <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {international.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-sm text-[#4E5D57]">
              International holiday packages are currently being updated. Contact
              our travel desk for custom departures.
            </p>
          )}
        </div>
      </section>

      {/* Section 7: Sri Lanka Inbound Tourism Packages */}
      <section className="border-y border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Sri Lanka Inbound Tourism"
            title="Sri Lanka Itineraries With Local Guides"
            subtitle="Designed for international travellers seeking Sri Lanka's cultural kingdoms, leopard safaris, emerald tea trails, golden beaches, luxury honeymoons, and wellness retreats."
            actionHref="/sri-lanka-tours"
            actionLabel="All Sri Lanka Tours"
          />
          {inbound.length > 0 ? (
            <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {inbound.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-sm text-[#4E5D57]">
              Sri Lanka inbound itineraries are currently being updated. Use our
              trip customiser for a tailored route.
            </p>
          )}
        </div>
      </section>

      {/* Section 8: Sri Lanka Domestic Tourism Packages (LKR) */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Domestic Tourism in LKR"
            title="Memorable Island Breaks for Sri Lankan Residents"
            subtitle="Family holidays, couples' getaways, school holiday tours, senior citizen comfort tours, adventure day-trips, and corporate outings priced transparently in Sri Lankan Rupees."
            actionHref="/domestic-tours"
            actionLabel="All Domestic Packages"
          />
          {domestic.length > 0 ? (
            <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {domestic.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-sm text-[#4E5D57]">
              Domestic LKR packages are currently being updated. Message us on
              WhatsApp for weekend rates.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
