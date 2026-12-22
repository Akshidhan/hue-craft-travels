"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PopOutDestinationCard } from "@/components/common/PopOutDestinationCard";
import { useVisaCountriesQuery } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import type { VisaRegion } from "@/types/domain";

const REGIONS: VisaRegion[] = ["Asia", "Middle East", "Europe", "Other"];

const REGION_FALLBACK_BG: Record<VisaRegion, string> = {
  Asia: "/images/popout/bg-japan-europe.jpg",
  "Middle East": "/images/intl-dubai-maldives.jpg",
  Europe: "/images/intl-europe.jpg",
  Other: "/images/popout/bg-ella.jpg",
};

interface VisaSpotlightSectionProps {
  totalCountries?: number;
}

export function VisaSpotlightSection({
  totalCountries = 22,
}: VisaSpotlightSectionProps) {
  const [region, setRegion] = useState<VisaRegion>("Asia");
  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useVisaCountriesQuery({ region });

  // Surface countries that already have extracted 3D pop-out subjects first in each region tab
  const orderedCountries = [...countries].sort((a, b) => {
    const aHasSubj = a.subject_image_url?.trim() ? 1 : 0;
    const bHasSubj = b.subject_image_url?.trim() ? 1 : 0;
    if (bHasSubj !== aHasSubj) return bHasSubj - aHasSubj;
    return a.id - b.id;
  });

  return (
    <section className="overflow-visible bg-[#FAF7F2] py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Global Visa Assistance"
          title={`Visa Guidance for ${totalCountries} Destinations`}
          subtitle="Official immigration links, document checklists, published government fees, appointment processes, and application support across Asia, the Middle East, Europe, and beyond."
          actionHref="/visa-services"
          actionLabel={`View all ${totalCountries} countries`}
        />

        <div
          role="group"
          aria-label="Filter visa destinations by region"
          className="mt-8 flex flex-wrap gap-2"
        >
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={region === r}
              onClick={() => setRegion(r)}
              className={cn(
                "press-feedback min-h-11 rounded-full px-5 py-2 text-sm font-medium",
                region === r
                  ? "bg-[#0B3B2E] text-[#FAF7F2]"
                  : "border border-[#8D8679] bg-white text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
              )}
            >
              {r}
            </button>
          ))}
        </div>

        {isError ? (
          <div
            role="alert"
            className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-900 sm:flex-row sm:items-center"
          >
            <p>
              Could not load visa guides for {region}. Check your connection and
              try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="press-feedback min-h-11 shrink-0 rounded-full bg-[#0B3B2E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
            >
              Retry
            </button>
          </div>
        ) : isLoading ? (
          <div
            role="status"
            aria-label={`Loading ${region} visa destinations`}
            className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-60 flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="h-5 w-16 rounded-full bg-[#F1EAE0]" />
                  <div className="h-6 w-32 rounded bg-[#F1EAE0]" />
                  <div className="h-3 w-full rounded bg-[#FAF7F2]" />
                </div>
                <div className="h-3 w-28 rounded bg-[#F1EAE0]" />
              </div>
            ))}
          </div>
        ) : orderedCountries.length === 0 ? (
          <p className="mt-7 rounded-2xl border border-[#E3D9C8] bg-white p-6 text-sm text-[#4E5D57]">
            No published visa guides found for {region}.
          </p>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-6 overflow-visible sm:grid-cols-2 lg:grid-cols-4">
            {orderedCountries.map((country) => (
              <PopOutDestinationCard
                key={country.slug}
                href={`/visa-services/${country.slug}`}
                title={country.country_name}
                badge={country.region}
                topRightTag={country.flag_code}
                subtitle={country.processing_time_info}
                actionLabel="View checklist & guide"
                bgImageUrl={
                  country.bg_image_url || REGION_FALLBACK_BG[country.region]
                }
                subjectImageUrl={country.subject_image_url}
                size="compact"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ))}
          </div>
        )}

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#C6973F]/40 bg-[#FFFDF8] p-4 text-xs leading-relaxed text-[#4E5D57]">
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B45B3E]"
            aria-hidden="true"
          />
          <p>{siteConfig.legal.visaDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
