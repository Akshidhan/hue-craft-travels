"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useVehiclesQuery } from "@/hooks/queries/use-catalog";
import { formatCurrency } from "@/lib/utils";
import { getVehicleAvailabilityDisplay } from "@/lib/validation/enquiries";

export function VehicleRentalPreview() {
  const { data: vehicles = [] } = useVehiclesQuery();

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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {vehicles.slice(0, 4).map((vehicle) => {
            const avail = getVehicleAvailabilityDisplay(
              vehicle.supplier_confirmed_available
            );
            return (
              <div
                key={vehicle.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] bg-[#0B3B2E]">
                  <img
                    src={vehicle.images[0] || "/images/vehicle-fleet.jpg"}
                    alt={vehicle.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B3B2E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F2]">
                    {vehicle.category.replace("_", " ")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-semibold text-[#0B3B2E]">
                    {vehicle.name}
                  </h3>

                  <div className="mt-2.5 flex items-center gap-3 text-xs text-[#4E5D57]">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-[#C6973F]" />
                      Up to {vehicle.seating_capacity} seats
                    </span>
                  </div>

                  <div className="mt-3">
                    {avail.showLiveAvailableBadge ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {avail.label}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-medium text-[#4E5D57]">
                        <Clock className="h-3.5 w-3.5 text-[#C6973F]" />
                        {avail.label}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#F1EAE0] pt-4">
                    <span className="text-sm font-bold text-[#0B3B2E]">
                      {formatCurrency(vehicle.daily_rate_lkr, "LKR")}
                      <span className="text-[11px] font-normal text-[#4E5D57]">
                        /day
                      </span>
                    </span>
                    <Link
                      href="/vehicles"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B3B2E] hover:text-[#C6973F]"
                    >
                      Book <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
