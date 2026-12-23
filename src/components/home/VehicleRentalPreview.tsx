import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import { formatCurrency } from "@/lib/utils";
import { getVehicleAvailabilityDisplay } from "@/lib/validation/enquiries";
import type { Vehicle, VehicleCategory } from "@/types/domain";

const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  car: "Sedan / Car",
  suv: "4WD SUV",
  van: "Passenger Van",
  kdh: "KDH High-Roof",
  minibus: "Minibus",
  luxury: "Luxury Car",
  airport_transfer: "Airport Transfer",
};

interface VehicleRentalPreviewProps {
  vehicles: Vehicle[];
}

export function VehicleRentalPreview({ vehicles }: VehicleRentalPreviewProps) {
  return (
    <section className="border-t border-[#E3D9C8] bg-[#F1EAE0] py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Fleet & Chauffeur Services"
          title="Reliable Vehicles Across Every Category"
          subtitle="From hybrid sedans and mountain-ready Prado SUVs to Toyota KDH High-Roof vans, minibuses, luxury cars, and 24/7 BIA airport transfers."
          actionHref="/vehicles"
          actionLabel="Explore Full Fleet"
        />

        {vehicles.length === 0 ? (
          <p className="mt-10 text-sm text-[#4E5D57]">
            Fleet rates are currently being updated. Contact our desk for
            chauffeur-driven quotes.
          </p>
        ) : (
          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {vehicles.slice(0, 4).map((vehicle) => {
              const avail = getVehicleAvailabilityDisplay(
                vehicle.supplier_confirmed_available
              );
              return (
                <article
                  key={vehicle.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white transition-colors hover:border-[#C6973F]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
                    <Image
                      src={vehicle.images[0] || "/images/vehicle-fleet.jpg"}
                      alt={`${vehicle.name} — chauffeur-driven Sri Lanka rental vehicle`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="hover-zoom-img object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0B3B2E]/90 px-3 py-1 text-xs font-medium text-[#FAF7F2]">
                      {CATEGORY_LABELS[vehicle.category] ||
                        vehicle.category.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-semibold text-[#0B3B2E]">
                      {vehicle.name}
                    </h3>

                    <div className="mt-2.5 flex items-center gap-3 text-xs text-[#4E5D57]">
                      <span className="tabular-nums inline-flex items-center gap-1">
                        <Users
                          className="h-3.5 w-3.5 text-[#73531C]"
                          aria-hidden="true"
                        />
                        Up to {vehicle.seating_capacity} seats
                      </span>
                    </div>

                    <div className="mt-3">
                      {avail.showLiveAvailableBadge ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {avail.label}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E3D9C8] bg-[#FAF7F2] px-2.5 py-1 text-xs font-medium text-[#4E5D57]">
                          <Clock
                            className="h-3.5 w-3.5 shrink-0 text-[#73531C]"
                            aria-hidden="true"
                          />
                          {avail.label}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[#F1EAE0] pt-4">
                      <span className="tabular-nums text-sm font-bold text-[#0B3B2E]">
                        {formatCurrency(vehicle.daily_rate_lkr, "LKR")}
                        <span className="text-xs font-normal text-[#4E5D57]">
                          /day
                        </span>
                      </span>
                      <Link
                        href="/vehicles"
                        className="inline-flex min-h-11 items-center text-xs font-semibold text-[#0B3B2E] underline-offset-4 transition-colors hover:text-[#125442] hover:underline"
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
