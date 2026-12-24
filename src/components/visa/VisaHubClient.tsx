"use client";

import { useState } from "react";
import { FileCheck2, Search, ShieldCheck } from "lucide-react";
import { VisaDestinationCard } from "@/components/common/VisaDestinationCard";
import { useVisaCountriesQuery } from "@/hooks/queries/use-catalog";
import { VISA_SERVICE_CATEGORIES } from "@/data/visa-countries";
import { siteConfig } from "@/i18n/en";
import { cn } from "@/lib/utils";
import type { VisaRegion } from "@/types/domain";

const REGION_TABS = ["All", "Asia", "Middle East", "Europe", "Other"] as const;

const REGION_FALLBACK_BG: Record<VisaRegion, string> = {
  Asia: "/images/intl-japan.jpg",
  "Middle East": "/images/real/dubai.jpg",
  Europe: "/images/intl-europe.jpg",
  Other: "/images/real/australia.jpg",
};

export function VisaHubClient() {
  const [region, setRegion] = useState<string>("All");
  const [search, setSearch] = useState("");

  const { data: countries = [], isLoading } = useVisaCountriesQuery({
    region,
    search,
  });

  return (
    <div className="section-container space-y-14 py-14">
      {/* Legal Compliance Notice */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-sage-border bg-sage/70 p-5">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
        <div>
          <h2 className="font-sans text-base font-bold text-forest">
            Please note
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink/85">
            {siteConfig.legal.visaDisclaimer}
          </p>
        </div>
      </div>

      {/* 7 Visa Service Categories */}
      <div>
        <p className="text-sm font-medium text-forest">
          What our visa desk covers
        </p>
        <h2 className="mt-1.5 font-display text-heading font-normal leading-heading text-forest sm:text-display-sm lg:text-display-md">
          Visa support <em className="italic">categories</em>
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VISA_SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-sage-border bg-white p-6"
            >
              <FileCheck2 className="h-5 w-5 text-forest" />
              <h3 className="mt-3 font-sans text-lg font-bold text-forest">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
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
            <p className="text-sm font-medium text-forest">
              Country guides
            </p>
            <h2 className="mt-1.5 font-display text-heading font-normal leading-heading text-forest sm:text-display-sm lg:text-display-md">
              Explore all 22 <em className="italic">countries</em>
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country (e.g., Japan, UK)..."
              className="w-full rounded-full border border-sage-border bg-white py-2.5 pl-10 pr-4 text-base outline-none focus:border-forest sm:text-sm"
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
                "press-feedback min-h-11 rounded-full px-5 py-2.5 text-sm font-medium",
                region === tab
                  ? "bg-forest text-cream"
                  : "border border-sage-border bg-sage text-ink hover:border-forest"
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
                className="h-44 animate-pulse rounded-2xl bg-sage"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c) => (
              <VisaDestinationCard
                key={c.slug}
                href={`/visa-services/${c.slug}`}
                title={c.country_name}
                badge={c.region}
                topRightTag={c.flag_code}
                subtitle={c.overview}
                actionLabel="Open checklist & guide"
                imageUrl={c.bg_image_url || REGION_FALLBACK_BG[c.region]}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
