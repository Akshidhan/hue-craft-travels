"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileCheck2, ShieldAlert } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useVisaCountriesQuery } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import type { VisaRegion } from "@/types/domain";

const REGIONS: VisaRegion[] = ["Asia", "Middle East", "Europe", "Other"];

export function VisaSpotlightSection() {
  const [region, setRegion] = useState<VisaRegion>("Asia");
  const { data: countries = [] } = useVisaCountriesQuery({ region });

  return (
    <section className="bg-[#FAF7F2] py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Global Visa Assistance"
          title="Trusted Visa Guidance for 22 Destinations"
          subtitle="Explore official immigration links, document checklists, published government fees, appointment processes, and application support across Asia, the Middle East, Europe, and beyond."
          actionHref="/visa-services"
          actionLabel="View All 22 Countries"
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={cn(
                "rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition",
                region === r
                  ? "bg-[#0B3B2E] text-[#FAF7F2]"
                  : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
              )}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((country) => (
            <Link
              key={country.slug}
              href={`/visa-services/${country.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C6973F] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F0EC] text-xs font-bold tracking-wider text-[#0B3B2E]">
                    {country.flag_code}
                  </span>
                  <FileCheck2 className="h-4 w-4 text-[#C6973F]" />
                </div>
                <h3 className="mt-3.5 font-display text-2xl font-semibold text-[#0B3B2E] group-hover:text-[#125442]">
                  {country.country_name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4E5D57]">
                  {country.processing_time_info}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3B2E]">
                Checklist &amp; Guide
                <ArrowRight className="h-3.5 w-3.5 text-[#C6973F] transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#C6973F]/40 bg-[#FFFDF8] p-4 text-xs leading-relaxed text-[#4E5D57]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B45B3E]" />
          <p>{siteConfig.legal.visaDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
