"use client";

import { useState } from "react";
import {
  FileCheck2,
  Search,
  ShieldAlert,
} from "lucide-react";
import { PopOutDestinationCard } from "@/components/common/PopOutDestinationCard";
import { useVisaCountriesQuery } from "@/hooks/queries/use-catalog";
import { VISA_SERVICE_CATEGORIES } from "@/data/visa-countries";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import type { VisaRegion } from "@/types/domain";

const REGION_TABS = ["All", "Asia", "Middle East", "Europe", "Other"] as const;

const REGION_FALLBACK_BG: Record<VisaRegion, string> = {
  Asia: "/images/popout/bg-japan-europe.jpg",
  "Middle East": "/images/intl-dubai-maldives.jpg",
  Europe: "/images/intl-europe.jpg",
  Other: "/images/popout/bg-ella.jpg",
};

export function VisaHubClient() {
  const [region, setRegion] = useState<string>("All");
  const [search, setSearch] = useState("");

  const { data: countries = [], isLoading } = useVisaCountriesQuery({
    region,
    search,
  });

  return (
    <div className="section-container py-14 space-y-14">
      {/* Legal Compliance Notice */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-[#C6973F]/50 bg-[#FFFDF8] p-5 shadow-xs">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B45B3E]" />
        <div>
          <h2 className="text-sm font-bold text-[#0B3B2E]">
            Important Visa Compliance Notice
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5D57] sm:text-sm">
            {siteConfig.legal.visaDisclaimer}
          </p>
        </div>
      </div>

      {/* 7 Visa Service Categories */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
          What Our Visa Desk Covers
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E] sm:text-4xl">
          Comprehensive Visa Assistance Categories
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VISA_SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[#E3D9C8] bg-white p-5"
            >
              <FileCheck2 className="h-5 w-5 text-[#C6973F]" />
              <h3 className="mt-3 text-sm font-bold text-[#0B3B2E]">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Country Explorer */}
      <div>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
              Country Guides
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E] sm:text-4xl">
              Explore All 22 Visa Destinations
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4E5D57]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country (e.g., Japan, UK)..."
              className="w-full rounded-full border border-[#E3D9C8] bg-white py-2.5 pl-10 pr-4 text-base outline-none focus:border-[#0B3B2E] sm:text-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {REGION_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRegion(tab)}
              className={cn(
                "press-feedback min-h-11 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider",
                region === tab
                  ? "bg-[#0B3B2E] text-[#FAF7F2]"
                  : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E]"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse rounded-2xl bg-[#E3D9C8]/40"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-6 overflow-visible sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c) => (
              <PopOutDestinationCard
                key={c.slug}
                href={`/visa-services/${c.slug}`}
                title={c.country_name}
                badge={c.region}
                topRightTag={c.flag_code}
                subtitle={c.overview}
                actionLabel="Open Visa Guide & Checklist"
                bgImageUrl={c.bg_image_url || REGION_FALLBACK_BG[c.region]}
                subjectImageUrl={c.subject_image_url}
                size="compact"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
