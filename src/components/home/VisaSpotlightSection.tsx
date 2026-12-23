"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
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

  const orderedCountries = [...countries].sort((a, b) => {
    const aHasSubj = a.subject_image_url?.trim() ? 1 : 0;
    const bHasSubj = b.subject_image_url?.trim() ? 1 : 0;
    if (bHasSubj !== aHasSubj) return bHasSubj - aHasSubj;
    return a.id - b.id;
  });

  return (
    <section className="overflow-visible bg-[#F7F5E9] py-20 lg:py-24">
      <div className="section-container">
        <SectionHeading
          title={
            <>
              Visa help for {totalCountries}{" "}
              <em className="italic">countries</em>
            </>
          }
          subtitle="Clear checklists and careful form checks. The embassy always makes the final decision."
          actionHref="/visa-services"
          actionLabel="See all countries"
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
                "press-feedback min-h-11 rounded-full px-5 py-2 text-[15px] font-medium",
                region === r
                  ? "bg-[#0B3B2E] text-[#F7F5E9]"
                  : "border border-[#0B3B2E]/20 bg-[#DCE6DF] text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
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
              className="btn-main !px-5 !py-2.5 text-sm"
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
                className="flex h-60 flex-col justify-between rounded-2xl border border-[#C9D6CE] bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="h-5 w-16 rounded-full bg-[#DCE6DF]" />
                  <div className="h-6 w-32 rounded bg-[#DCE6DF]" />
                  <div className="h-3 w-full rounded bg-[#F7F5E9]" />
                </div>
                <div className="h-3 w-28 rounded bg-[#DCE6DF]" />
              </div>
            ))}
          </div>
        ) : orderedCountries.length === 0 ? (
          <p className="mt-7 rounded-2xl border border-[#C9D6CE] bg-white p-6 text-[15px] text-[#14231C]/75">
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

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#C9D6CE] bg-[#DCE6DF]/70 p-4 text-[14px] leading-relaxed text-[#14231C]/85">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
            aria-hidden="true"
          />
          <p>{siteConfig.legal.visaDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
