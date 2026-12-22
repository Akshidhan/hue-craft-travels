"use client";

import Link from "next/link";
import { useState } from "react";
import { FileCheck2, ShieldAlert } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useVisaCountriesQuery } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import type { VisaRegion } from "@/types/domain";

const REGIONS: VisaRegion[] = ["Asia", "Middle East", "Europe", "Other"];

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

  return (
    <section className="bg-[#FAF7F2] py-20">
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
                "min-h-11 rounded-full px-5 py-2 text-sm font-medium transition-colors",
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
              className="min-h-11 shrink-0 rounded-full bg-[#0B3B2E] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#125442]"
            >
              Retry
            </button>
          </div>
        ) : isLoading ? (
          <div
            role="status"
            aria-label={`Loading ${region} visa destinations`}
            className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-44 flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="h-3 w-8 rounded bg-[#F1EAE0]" />
                  <div className="h-6 w-32 rounded bg-[#F1EAE0]" />
                  <div className="h-3 w-full rounded bg-[#FAF7F2]" />
                </div>
                <div className="h-3 w-28 rounded bg-[#F1EAE0]" />
              </div>
            ))}
          </div>
        ) : countries.length === 0 ? (
          <p className="mt-7 rounded-2xl border border-[#E3D9C8] bg-white p-6 text-sm text-[#4E5D57]">
            No published visa guides found for {region}.
          </p>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/visa-services/${country.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5 transition-colors hover:border-[#0B3B2E]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#73531C]">
                      {country.flag_code}
                    </span>
                    <FileCheck2
                      className="h-4 w-4 text-[#0B3B2E]/70"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#0B3B2E] transition-colors group-hover:text-[#125442]">
                    {country.country_name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4E5D57]">
                    {country.processing_time_info}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-[#0B3B2E] underline-offset-4 group-hover:underline">
                  View checklist &amp; guide
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#C6973F]/40 bg-[#FFFDF8] p-4 text-xs leading-relaxed text-[#4E5D57]">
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
