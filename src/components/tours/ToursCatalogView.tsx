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
        <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sage-border bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-forest">
              Fixed Sri Lankan Rupee (LKR) prices for local tours
            </p>
            <p className="mt-1 text-base font-semibold text-forest">
              Enquire for either a private family or corporate tour, or a
              scheduled group departure.
            </p>
          </div>
          <div className="inline-flex shrink-0 rounded-full border border-sage-border bg-sage p-1">
            <button
              type="button"
              onClick={() => setDepartureStyle("private")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-sm font-semibold",
                departureStyle === "private"
                  ? "bg-forest text-cream"
                  : "text-ink/80"
              )}
            >
              Private tour
            </button>
            <button
              type="button"
              onClick={() => setDepartureStyle("group")}
              className={cn(
                "press-feedback min-h-10 rounded-full px-4 py-2 text-sm font-semibold",
                departureStyle === "group"
                  ? "bg-forest text-cream"
                  : "text-ink/80"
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
            "press-feedback min-h-11 rounded-full px-5 py-2.5 text-sm font-medium",
            selected === "all"
              ? "bg-forest text-cream"
              : "border border-sage-border bg-white text-ink hover:border-forest hover:text-forest"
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
              "press-feedback min-h-11 rounded-full px-5 py-2.5 text-sm font-medium",
              selected === option
                ? "bg-forest text-cream"
                : "border border-sage-border bg-white text-ink hover:border-forest hover:text-forest"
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
              className="h-96 animate-pulse rounded-2xl bg-sage"
            />
          ))}
        </div>
      ) : tours.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-sage-border bg-white p-10 text-center">
          <p className="font-display text-heading-sm font-normal text-forest">
            Bespoke packages available for &ldquo;{selected}&rdquo;
          </p>
          <p className="mx-auto mt-2 max-w-lg text-base text-ink/80">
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
      <div className="mt-16 rounded-3xl bg-forest p-8 text-cream sm:p-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-sun-gold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tailor-made options
            </p>
            <h2 className="mt-2 font-display text-heading font-normal leading-sub sm:text-display-xs">
              {customCtaTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-cream/85">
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
              <Compass className="h-4 w-4 text-sun-gold" aria-hidden="true" />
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
