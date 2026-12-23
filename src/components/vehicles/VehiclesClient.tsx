"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import { VEHICLE_CATEGORIES } from "@/data/vehicles-experiences";
import { useVehiclesQuery } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { cn, formatCurrency } from "@/lib/utils";
import { getVehicleAvailabilityDisplay } from "@/lib/validation/enquiries";
import type { Vehicle } from "@/types/domain";

export function VehiclesClient() {
  const [category, setCategory] = useState<string>("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const { data: vehicles = [] } = useVehiclesQuery(category);

  return (
    <div className="section-container py-14 space-y-10">
      {/* Supplier Confirmation Policy Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#C6973F]/40 bg-[#FFFDF8] p-5 text-xs leading-relaxed text-[#4E5D57]">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3B2E]" />
        <p>
          <strong className="text-[#0B3B2E]">
            Supplier-Verified Fleet Transparency:
          </strong>{" "}
          {siteConfig.legal.vehicleAvailabilityNote} Live availability badges
          only appear when actively confirmed by our partner vehicle providers.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {VEHICLE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={cn(
              "press-feedback min-h-11 rounded-full px-4 py-2.5 text-xs font-semibold",
              category === cat.id
                ? "bg-[#0B3B2E] text-[#FAF7F2]"
                : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Vehicle Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v) => {
          const avail = getVehicleAvailabilityDisplay(
            v.supplier_confirmed_available
          );
          return (
            <article
              key={v.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white shadow-xs"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
                <Image
                  src={v.images[0] || "/images/vehicle-fleet.jpg"}
                  alt={`${v.name} — Sri Lanka chauffeur-driven vehicle rental (up to ${v.seating_capacity} passengers)`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B3B2E]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E0B764]">
                  {v.category.replace("_", " ")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  {avail.showLiveAvailableBadge ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {avail.label}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#4E5D57]">
                      <Clock className="h-3.5 w-3.5 text-[#C6973F]" />
                      {avail.label}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-2xl font-semibold text-[#0B3B2E]">
                  {v.name}
                </h2>

                <div className="mt-3 flex items-center gap-4 text-xs text-[#4E5D57]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#C6973F]" />
                    Up to {v.seating_capacity} passengers
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#C6973F]" />
                    {v.luggage_capacity} bags
                  </span>
                </div>

                {/* Facilities */}
                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E5D57]">
                    Available Facilities
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {v.facilities.map((f) => (
                      <span
                        key={f}
                        className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-[11px] text-[#17211E]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Driver Options */}
                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E5D57]">
                    Driver Options
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#17211E]">
                    {v.driver_options.map((opt) => (
                      <li key={opt} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B2E]" />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Conditions */}
                <p className="mt-4 text-[11px] leading-relaxed text-[#4E5D57]">
                  <strong className="text-[#17211E]">Conditions:</strong>{" "}
                  {v.rental_conditions}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-[#F1EAE0] pt-5">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#4E5D57]">
                      Indicative From
                    </span>
                    <span className="text-base font-bold text-[#0B3B2E]">
                      {formatCurrency(v.daily_rate_lkr, "LKR")}/day
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(v)}
                    className="press-feedback min-h-11 rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#125442]"
                  >
                    Enquire &amp; Book
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <QuickEnquiryModal
        open={Boolean(selectedVehicle)}
        onClose={() => setSelectedVehicle(null)}
        enquiryType="vehicle"
        subjectTitle={selectedVehicle?.name || "Vehicle Rental"}
        sourcePage="/vehicles"
        defaultCurrency="LKR"
        extraDetails={{
          vehicle_slug: selectedVehicle?.slug,
          vehicle_category: selectedVehicle?.category,
          seating_capacity: selectedVehicle?.seating_capacity,
          supplier_confirmed: selectedVehicle?.supplier_confirmed_available,
        }}
      />
    </div>
  );
}
