import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Users } from "lucide-react";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import { getVehicleAvailabilityDisplay } from "@/lib/validation/enquiries";
import type { Vehicle, VehicleCategory } from "@/types/domain";

const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  car: "Hybrid car",
  suv: "4WD SUV",
  van: "Touring van",
  kdh: "KDH high roof",
  minibus: "Minibus",
  luxury: "Luxury car",
  airport_transfer: "Airport transfer",
};

interface VehicleRentalPreviewProps {
  vehicles: Vehicle[];
}

export function VehicleRentalPreview({ vehicles }: VehicleRentalPreviewProps) {
  return (
    <section className="border-t border-sage-border bg-sage py-20 lg:py-24">
      <div className="section-container">
        <SectionHeading
          title={
            <>
              A comfortable <em className="italic">ride</em>, always
            </>
          }
          subtitle="Every car comes with a driver who knows the roads."
          actionHref="/vehicles"
          actionLabel="See all vehicles"
        />

        {vehicles.length === 0 ? (
          <p className="mt-10 text-body-sm text-ink/75">
            Fleet rates are currently being updated. Contact our desk for
            chauffeur-driven quotes.
          </p>
        ) : (
          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {vehicles.slice(0, 4).map((vehicle) => {
              const avail = getVehicleAvailabilityDisplay(
                vehicle.supplier_confirmed_available
              );
              const isAirportTransfer = vehicle.category === "airport_transfer";
              return (
                <article
                  key={vehicle.slug}
                  className="hover-card-subtle group flex flex-col overflow-hidden rounded-2xl border border-sage-border bg-white transition-colors hover:border-forest"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-forest">
                    <Image
                      src={vehicle.images[0] || "/images/vehicle-fleet.jpg"}
                      alt={`${vehicle.name} — chauffeur-driven Sri Lanka rental vehicle`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="hover-zoom-img object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-xs font-medium text-cream">
                      {CATEGORY_LABELS[vehicle.category] ||
                        vehicle.category.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-sans text-card font-bold leading-snug text-forest">
                      {vehicle.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-3 text-sm text-ink/75">
                      <span className="tabular-nums inline-flex items-center gap-1.5">
                        <Users
                          className="h-4 w-4 text-forest"
                          aria-hidden="true"
                        />
                        Up to {vehicle.seating_capacity} seats
                      </span>
                    </div>

                    <div className="mt-3">
                      {avail.showLiveAvailableBadge ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-sage px-3 py-1 text-xs font-medium text-forest">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {avail.label}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-border bg-cream px-3 py-1 text-xs font-medium text-ink/80">
                          <Clock
                            className="h-3.5 w-3.5 shrink-0 text-forest"
                            aria-hidden="true"
                          />
                          {avail.label}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-end justify-between border-t border-sage pt-4">
                      <div>
                        <PriceDisplay
                          amount={vehicle.daily_rate_lkr}
                          baseCurrency="LKR"
                          fixed
                          className="block font-sans text-xl font-bold text-forest"
                        />
                        <span className="text-sm text-ink/70">
                          {isAirportTransfer ? "per trip" : "per day"}
                        </span>
                      </div>
                      <Link
                        href="/vehicles"
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline-offset-4 hover:underline"
                      >
                        Check availability
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
