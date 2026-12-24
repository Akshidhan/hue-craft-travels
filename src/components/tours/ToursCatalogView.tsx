"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { TourCard } from "@/components/tours/TourCard";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import { useToursQuery } from "@/hooks/queries/use-catalog";
import { cn } from "@/lib/utils";
import type { EnquiryType, TourPackage, TourType } from "@/types/domain";

export interface TourFilterGroup {
  label: string;
  categories: readonly string[];
}

interface ToursCatalogViewProps {
  tourType: TourType;
  filterMode: "destination" | "category";
  filterOptions?: readonly string[];
  filterGroups?: readonly TourFilterGroup[];
  initialTours?: TourPackage[];
  enquiryType: EnquiryType;
  defaultCurrency?: "USD" | "LKR";
  showPrivateGroupToggle?: boolean;
  customCtaTitle: string;
  customCtaSubtitle: string;
}

export function ToursCatalogView({
  tourType,
  filterMode,
  filterOptions = [],
  filterGroups,
  initialTours,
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

  // Always load the full tourType catalog with instant SSR initialData so pages
  // never flash empty skeleton boxes on first load or when switching filters.
  const { data: allTours = [], isLoading } = useToursQuery(
    { tourType },
    initialTours
  );

  const buttonLabels = useMemo(() => {
    if (filterGroups && filterGroups.length > 0) {
      return filterGroups.map((g) => g.label);
    }
    return [...filterOptions];
  }, [filterGroups, filterOptions]);

  const tours = useMemo(() => {
    if (selected === "all") return allTours;

    if (filterMode === "destination") {
      const needle = selected.toLowerCase();
      return allTours.filter((t) =>
        t.destination.toLowerCase().includes(needle)
      );
    }

    if (filterGroups && filterGroups.length > 0) {
      const matchedGroup = filterGroups.find((g) => g.label === selected);
      if (matchedGroup) {
        const allowed = new Set(
          matchedGroup.categories.map((c) => c.toLowerCase())
        );
        return allTours.filter((t) =>
          t.categories.some((c) => allowed.has(c.toLowerCase()))
        );
      }
    }

    const needle = selected.toLowerCase();
    return allTours.filter((t) =>
      t.categories.some((c) => c.toLowerCase() === needle)
    );
  }, [allTours, filterGroups, filterMode, selected]);

  return (
    <div className="section-container py-14">
      {showPrivateGroupToggle && (
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C9D6CE] bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[14px] font-medium text-[#0B3B2E]">
              Fixed Sri Lankan Rupee (LKR) prices for local tours
            </p>
            <p className="mt-1 text-[16px] font-semibold text-[#0B3B2E]">
              Enquire for either a private family or corporate tour, or a
              scheduled group departure.
            </p>
          </div>
          <div className="inline-flex shrink-0 rounded-full border border-[#C9D6CE] bg-[#DCE6DF] p-1">
            <button
              type="button"
              onClick={() => setDepartureStyle("private")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-[14px] font-semibold",
                departureStyle === "private"
                  ? "bg-[#0B3B2E] text-[#F7F5E9]"
                  : "text-[#14231C]/80"
              )}
            >
              Private tour
            </button>
            <button
              type="button"
              onClick={() => setDepartureStyle("group")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-[14px] font-semibold",
                departureStyle === "group"
                  ? "bg-[#0B3B2E] text-[#F7F5E9]"
                  : "text-[#14231C]/80"
              )}
            >
              Group departure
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
            "press-feedback min-h-11 rounded-full px-5 py-2.5 text-[14px] font-medium",
            selected === "all"
              ? "bg-[#0B3B2E] text-[#F7F5E9]"
              : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
          )}
        >
          All {filterMode === "destination" ? "destinations" : "tours"}
        </button>
        {buttonLabels.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setSelected(option)}
            className={cn(
              "press-feedback min-h-11 rounded-full px-5 py-2.5 text-[14px] font-medium",
              selected === option
                ? "bg-[#0B3B2E] text-[#F7F5E9]"
                : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
            )}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      {isLoading && allTours.length === 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-96 animate-pulse rounded-2xl bg-[#DCE6DF]"
            />
          ))}
        </div>
      ) : tours.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#C9D6CE] bg-white p-10 text-center">
          <p className="font-display text-[32px] font-normal text-[#0B3B2E]">
            Bespoke packages available for &ldquo;{selected}&rdquo;
          </p>
          <p className="mx-auto mt-2 max-w-lg text-[16px] text-[#14231C]/80">
            Our Colombo specialists tailor routes on demand for this category.
            Send a quick request or use our trip planner for a clear quotation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-main"
            >
              Request tailored quote
            </button>
            <button
              type="button"
              onClick={() => setSelected("all")}
              className="btn-quiet"
            >
              Show all packages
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
      <div className="mt-16 rounded-3xl bg-[#0B3B2E] p-8 text-[#F7F5E9] sm:p-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#E3B85C]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tailor-made options
            </p>
            <h2 className="mt-2 font-display text-[34px] font-normal leading-[1.1] sm:text-[42px]">
              {customCtaTitle}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#F7F5E9]/85">
              {customCtaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-special"
            >
              Quick enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link href="/customise-trip" className="btn-quiet-dark">
              <Compass className="h-4 w-4 text-[#E3B85C]" aria-hidden="true" />
              Plan my trip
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
