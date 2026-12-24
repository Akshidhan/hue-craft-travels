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
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import { VEHICLE_CATEGORIES } from "@/data/vehicles-experiences";
import { useVehiclesQuery } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import { getVehicleAvailabilityDisplay } from "@/lib/validation/enquiries";
import type { Vehicle } from "@/types/domain";

interface VehiclesClientProps {
  initialVehicles?: Vehicle[];
}

export function VehiclesClient({ initialVehicles }: VehiclesClientProps) {
  const [category, setCategory] = useState<string>("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const { data: queriedVehicles } = useVehiclesQuery();
  const allVehicles =
    queriedVehicles && queriedVehicles.length > 0
      ? queriedVehicles
      : (initialVehicles ?? []);
  const vehicles =
    category === "all"
      ? allVehicles
      : allVehicles.filter((v) => v.category === category);

  return (
    <div className="section-container space-y-10 py-14">
      {/* Supplier Confirmation Policy Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-sage-border bg-sage/70 p-5 text-sm leading-relaxed text-ink/85">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
        <p>
          <strong className="text-forest">
            How we confirm your vehicle:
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
              "press-feedback min-h-11 rounded-full px-5 py-2.5 text-sm font-medium",
              category === cat.id
                ? "bg-forest text-cream"
                : "border border-sage-border bg-white text-ink hover:border-forest"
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
          const isAirportTransfer = v.category === "airport_transfer";
          return (
            <article
              key={v.slug}
              className="hover-card-subtle flex flex-col overflow-hidden rounded-2xl border border-sage-border bg-white"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-forest">
                <Image
                  src={v.images[0] || "/images/vehicle-fleet.jpg"}
                  alt={`${v.name} — Sri Lanka chauffeur-driven vehicle rental (up to ${v.seating_capacity} passengers)`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-forest/90 px-3 py-1 text-xs font-medium text-cream">
                  {v.category.replace("_", " ")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  {avail.showLiveAvailableBadge ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {avail.label}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-border bg-cream px-3 py-1 text-xs font-medium text-ink/80">
                      <Clock className="h-3.5 w-3.5 text-forest" />
                      {avail.label}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-sans text-card font-bold leading-snug text-forest">
                  {v.name}
                </h2>

                <div className="mt-3 flex items-center gap-4 text-sm text-ink/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-forest" />
                    Up to {v.seating_capacity} seats
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-forest" />
                    {v.luggage_capacity} bags
                  </span>
                </div>

                {/* Facilities */}
                <div className="mt-4">
                  <p className="text-caption font-semibold text-forest">
                    Available facilities
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {v.facilities.map((f) => (
                      <span
                        key={f}
                        className="rounded-full bg-sage/60 px-2.5 py-1 text-xs text-ink"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Driver Options */}
                <div className="mt-4">
                  <p className="text-caption font-semibold text-forest">
                    Driver options
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm text-ink">
                    {v.driver_options.map((opt) => (
                      <li key={opt} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Conditions */}
                <p className="mt-4 text-caption leading-relaxed text-ink/75">
                  <strong className="text-ink">Conditions:</strong>{" "}
                  {v.rental_conditions}
                </p>

                <div className="mt-auto flex items-end justify-between border-t border-sage pt-5">
                  <div>
                    <PriceDisplay
                      amount={v.daily_rate_lkr}
                      baseCurrency="LKR"
                      fixed
                      className="block font-sans text-xl font-bold text-forest"
                    />
                    <span className="text-sm text-ink/70">
                      {isAirportTransfer ? "per trip" : "per day"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(v)}
                    className="btn-main !px-5 !py-2.5 text-sm"
                  >
                    Enquire &amp; book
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
