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
      {/* Sri Lanka Inbound Tours */}
      <section className="bg-[#F7F5E9] py-20 lg:py-24">
        <div className="section-container">
          <SectionHeading
            title={
              <>
                See the island <em className="italic">properly</em>
              </>
            }
            subtitle="Private trips with a local guide, planned around the way you like to travel."
            actionHref="/sri-lanka-tours"
            actionLabel="All Sri Lanka tours"
          />
          {inbound.length > 0 ? (
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {inbound.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-[15px] text-[#14231C]/75">
              Sri Lanka itineraries are currently being updated. Plan your trip
              with our Colombo desk for a custom route.
            </p>
          )}
        </div>
      </section>

      {/* International Trips Abroad */}
      <section className="border-y border-[#C9D6CE] bg-[#DCE6DF] py-20 lg:py-24">
        <div className="section-container">
          <SectionHeading
            title={
              <>
                Go <em className="italic">further</em> from home
              </>
            }
            subtitle="Flights, hotels and visa help, all planned by one team in Colombo."
            actionHref="/international-tours"
            actionLabel="All trips abroad"
          />
          {international.length > 0 ? (
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {international.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-[15px] text-[#14231C]/75">
              International holidays are currently being updated. Contact our
              desk for custom departures.
            </p>
          )}
        </div>
      </section>

      {/* Local / Domestic Island Breaks */}
      <section className="bg-[#F7F5E9] py-20 lg:py-24">
        <div className="section-container">
          <SectionHeading
            title={
              <>
                Local breaks across the <em className="italic">island</em>
              </>
            }
            subtitle="Curated stays for families, couples, senior travellers, and office groups — priced in fixed Sri Lankan Rupees (LKR)."
            actionHref="/domestic-tours"
            actionLabel="All local tours"
          />
          {domestic.length > 0 ? (
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {domestic.slice(0, 3).map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </StaggerGrid>
          ) : (
            <p className="mt-10 text-[15px] text-[#14231C]/75">
              Local tour packages are currently being updated. Message us on
              WhatsApp for weekend rates.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
