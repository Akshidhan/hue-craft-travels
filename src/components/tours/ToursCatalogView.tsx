"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { TourCard } from "@/components/tours/TourCard";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import { useToursQuery } from "@/hooks/queries/use-catalog";
import { cn } from "@/lib/utils";
import type { EnquiryType, TourType } from "@/types/domain";

interface ToursCatalogViewProps {
  tourType: TourType;
  filterMode: "destination" | "category";
  filterOptions: readonly string[];
  enquiryType: EnquiryType;
  defaultCurrency?: "USD" | "LKR";
  showPrivateGroupToggle?: boolean;
  customCtaTitle: string;
  customCtaSubtitle: string;
}

export function ToursCatalogView({
  tourType,
  filterMode,
  filterOptions,
  enquiryType,
  defaultCurrency = "USD",
  showPrivateGroupToggle = false,
  customCtaTitle,
  customCtaSubtitle,
}: ToursCatalogViewProps) {
  const [selected, setSelected] = useState<string>("all");
  const [departureStyle, setDepartureStyle] = useState<"private" | "group">(
    "private"
  );
  const [modalOpen, setModalOpen] = useState(false);

  const { data: tours = [], isLoading } = useToursQuery({
    tourType,
    destination: filterMode === "destination" ? selected : undefined,
    category: filterMode === "category" ? selected : undefined,
  });

  return (
    <div className="section-container py-14">
      {showPrivateGroupToggle && (
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E3D9C8] bg-white p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
              Sri Lankan Resident Options (LKR)
            </p>
            <p className="mt-1 text-sm font-medium text-[#0B3B2E]">
              Enquire for either a Private Family/Corporate Tour or a Scheduled
              Group Departure.
            </p>
          </div>
          <div className="inline-flex shrink-0 rounded-full bg-[#FAF7F2] p-1 border border-[#E3D9C8]">
            <button
              type="button"
              onClick={() => setDepartureStyle("private")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-xs font-semibold",
                departureStyle === "private"
                  ? "bg-[#0B3B2E] text-[#FAF7F2]"
                  : "text-[#4E5D57]"
              )}
            >
              Private Tour
            </button>
            <button
              type="button"
              onClick={() => setDepartureStyle("group")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-xs font-semibold",
                departureStyle === "group"
                  ? "bg-[#0B3B2E] text-[#FAF7F2]"
                  : "text-[#4E5D57]"
              )}
            >
              Group Departure
            </button>
          </div>
        </div>
      )}

      <h2 className="sr-only">Browse Curated Tour Packages</h2>

      {/* Interactive Filter Chips */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={cn(
            "press-feedback min-h-11 rounded-full px-4 py-2.5 text-xs font-semibold",
            selected === "all"
              ? "bg-[#0B3B2E] text-[#FAF7F2]"
              : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
          )}
        >
          All {filterMode === "destination" ? "Destinations" : "Categories"}
        </button>
        {filterOptions.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setSelected(option)}
            className={cn(
              "press-feedback min-h-11 rounded-full px-4 py-2.5 text-xs font-semibold",
              selected === option
                ? "bg-[#0B3B2E] text-[#FAF7F2]"
                : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
            )}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      {isLoading ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-96 animate-pulse rounded-2xl bg-[#E3D9C8]/40"
            />
          ))}
        </div>
      ) : tours.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#E3D9C8] bg-white p-10 text-center">
          <p className="font-display text-2xl font-semibold text-[#0B3B2E]">
            Bespoke Packages Available for &ldquo;{selected}&rdquo;
          </p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#4E5D57]">
            Our travel specialists tailor itineraries on demand for this
            category. Send a quick request or use our trip customiser for a
            personalised quotation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-[#0B3B2E] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2]"
            >
              Request Tailored Quote
            </button>
            <button
              type="button"
              onClick={() => setSelected("all")}
              className="rounded-full border border-[#E3D9C8] px-6 py-2.5 text-sm font-semibold text-[#0B3B2E]"
            >
              Show All Packages
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      )}

      {/* Custom Package Banner */}
      <div className="mt-16 rounded-3xl border border-[#C6973F]/35 bg-[#0B3B2E] p-8 text-[#FAF7F2] sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B764]">
              <Sparkles className="h-3.5 w-3.5" />
              Tailor-Made Options
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold">
              {customCtaTitle}
            </h2>
            <p className="mt-2 text-sm text-[#FAF7F2]/80">
              {customCtaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="press-feedback inline-flex items-center gap-2 rounded-full bg-[#C6973F] px-6 py-3 text-sm font-bold text-[#0B3B2E] hover:bg-[#d8aa50]"
            >
              Quick Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/customise-trip"
              className="press-feedback inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-white/10"
            >
              <Compass className="h-4 w-4 text-[#E0B764]" />
              Full Trip Builder
            </Link>
          </div>
        </div>
      </div>

      <QuickEnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        enquiryType={enquiryType}
        subjectTitle={`${
          selected !== "all" ? `${selected} — ` : ""
        }${customCtaTitle}`}
        sourcePage={
          tourType === "inbound" ? "/sri-lanka-tours" : `/${tourType}-tours`
        }
        defaultCurrency={defaultCurrency}
        extraDetails={{
          selected_filter: selected,
          ...(showPrivateGroupToggle ? { departure_style: departureStyle } : {}),
        }}
      />
    </div>
  );
}
