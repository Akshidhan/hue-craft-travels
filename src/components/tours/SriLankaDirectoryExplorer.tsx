"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Compass,
  Info,
  MapPin,
  Search,
} from "lucide-react";
import { SRI_LANKA_PROVINCES } from "@/data/destinations-catalogue";
import { cn } from "@/lib/utils";
import type {
  SriLankaCategoryPlaceRecord,
  SriLankaCategoryRecord,
  SriLankaDestinationRecord,
  SriLankaProvince,
} from "@/types/domain";

interface SriLankaDirectoryExplorerProps {
  destinations: SriLankaDestinationRecord[];
  categories: SriLankaCategoryRecord[];
  categoryPlaces: SriLankaCategoryPlaceRecord[];
}

export function SriLankaDirectoryExplorer({
  destinations,
  categories,
  categoryPlaces,
}: SriLankaDirectoryExplorerProps) {
  const [mode, setMode] = useState<"categories" | "provinces">("categories");
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(
    categories[0]?.slug ?? "wildlife-tourism"
  );
  const [selectedProvince, setSelectedProvince] = useState<
    SriLankaProvince | "all"
  >("Central Province");
  const [search, setSearch] = useState("");

  const activeCategory = useMemo(
    () =>
      categories.find((c) => c.slug === selectedCategorySlug) ?? categories[0],
    [categories, selectedCategorySlug]
  );

  const normalizedQuery = search.trim().toLowerCase();

  const visibleCategoryEntries = useMemo(() => {
    if (normalizedQuery) {
      return categoryPlaces.filter(
        (entry) =>
          entry.place_name.toLowerCase().includes(normalizedQuery) ||
          entry.highlights.toLowerCase().includes(normalizedQuery) ||
          entry.best_months.toLowerCase().includes(normalizedQuery)
      );
    }
    return categoryPlaces.filter(
      (entry) => entry.category_slug === activeCategory?.slug
    );
  }, [activeCategory?.slug, categoryPlaces, normalizedQuery]);

  const categoryNameBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of categories) {
      map.set(c.slug, c.name);
    }
    return map;
  }, [categories]);

  const visibleProvincePlaces = useMemo(() => {
    return destinations.filter((dest) => {
      if (normalizedQuery) {
        return (
          dest.name.toLowerCase().includes(normalizedQuery) ||
          dest.highlight.toLowerCase().includes(normalizedQuery) ||
          dest.province.toLowerCase().includes(normalizedQuery) ||
          (dest.secondary_province ?? "").toLowerCase().includes(normalizedQuery)
        );
      }
      if (selectedProvince === "all") return true;
      return (
        dest.province === selectedProvince ||
        dest.secondary_province === selectedProvince
      );
    });
  }, [destinations, normalizedQuery, selectedProvince]);

  const provinceCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const prov of SRI_LANKA_PROVINCES) {
      counts.set(
        prov,
        destinations.filter(
          (d) => d.province === prov || d.secondary_province === prov
        ).length
      );
    }
    return counts;
  }, [destinations]);

  const hasBestMonthsColumn = useMemo(
    () => visibleCategoryEntries.some((entry) => Boolean(entry.best_months)),
    [visibleCategoryEntries]
  );

  return (
    <section
      id="sri-lanka-directory"
      className="border-t border-[#C9D6CE] bg-[#DCE6DF] py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[14px] font-medium text-[#0B3B2E]">
              Complete island guide · {destinations.length} places across 9
              provinces &amp; {categories.length} travel themes
            </p>
            <h2 className="mt-1.5 font-display text-[34px] font-normal leading-[1.08] text-[#0B3B2E] sm:text-[44px] lg:text-[52px]">
              Explore Sri Lanka by <em className="italic">theme</em> or province
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#14231C]/80">
              Browse our curated island catalogue — ranked with the top picks
              first — and add any destination straight into your custom trip
              plan.
            </p>
          </div>

          {/* Mode Toggle + Instant Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Browse Sri Lanka places by category or province"
              className="inline-flex rounded-full border border-[#C9D6CE] bg-white p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "categories"}
                onClick={() => setMode("categories")}
                className={cn(
                  "press-feedback min-h-10 rounded-full px-4 py-2 text-[14px] font-semibold",
                  mode === "categories"
                    ? "bg-[#0B3B2E] text-[#F7F5E9]"
                    : "text-[#14231C]/80 hover:text-[#0B3B2E]"
                )}
              >
                {categories.length} Categories
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "provinces"}
                onClick={() => setMode("provinces")}
                className={cn(
                  "press-feedback min-h-10 rounded-full px-4 py-2 text-[14px] font-semibold",
                  mode === "provinces"
                    ? "bg-[#0B3B2E] text-[#F7F5E9]"
                    : "text-[#14231C]/80 hover:text-[#0B3B2E]"
                )}
              >
                9 Provinces
              </button>
            </div>

            <div className="relative min-w-[230px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B3B2E]/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search a place, park, or beach..."
                aria-label="Search Sri Lanka places"
                className="min-h-11 w-full rounded-full border border-[#C9D6CE] bg-white py-2 pl-10 pr-4 text-[14px] text-[#14231C] outline-none focus:border-[#0B3B2E]"
              />
            </div>
          </div>
        </div>

        {/* MODE 1: 18 Categories */}
        {mode === "categories" && (
          <div className="mt-8 space-y-6">
            {!normalizedQuery && (
              <>
                {/* Compact Select on Phones */}
                <div className="sm:hidden">
                  <label
                    htmlFor="sl-category-select"
                    className="block text-[13px] font-semibold text-[#0B3B2E]"
                  >
                    Choose a category
                  </label>
                  <select
                    id="sl-category-select"
                    value={activeCategory?.slug ?? ""}
                    onChange={(e) => setSelectedCategorySlug(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-[15px] font-semibold text-[#0B3B2E]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Clean Pill Strip on Tablet & Desktop */}
                <div className="hidden flex-wrap gap-2 sm:flex">
                  {categories.map((cat) => {
                    const active = cat.slug === activeCategory?.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => setSelectedCategorySlug(cat.slug)}
                        className={cn(
                          "press-feedback min-h-10 rounded-full px-4 py-2 text-[13px] font-medium",
                          active
                            ? "bg-[#0B3B2E] text-[#F7F5E9]"
                            : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
                        )}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Selected Category Panel */}
            <div className="overflow-hidden rounded-3xl border border-[#C9D6CE] bg-white shadow-xs">
              <div className="flex flex-col justify-between gap-4 border-b border-[#DCE6DF] bg-[#F7F5E9]/70 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-sans text-[22px] font-bold text-[#0B3B2E]">
                    {normalizedQuery
                      ? `Search results for "${search.trim()}"`
                      : activeCategory?.name}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[#14231C]/75">
                    {normalizedQuery
                      ? `${visibleCategoryEntries.length} matching places across all ${categories.length} themes`
                      : `${visibleCategoryEntries.length} recommended ${
                          activeCategory?.place_column_label.toLowerCase() ===
                          "route"
                            ? "routes"
                            : "places"
                        } — top picks listed first`}
                  </p>
                </div>

                {!normalizedQuery && activeCategory && (
                  <Link
                    href={`/customise-trip?scope=sri-lanka&category=${encodeURIComponent(
                      activeCategory.name
                    )}`}
                    className="btn-main shrink-0 !px-5 !py-2.5 text-[14px]"
                  >
                    <Compass
                      className="h-4 w-4 text-[#E3B85C]"
                      aria-hidden="true"
                    />
                    Plan a {activeCategory.name.split(" ")[0]} trip
                  </Link>
                )}
              </div>

              {!normalizedQuery && activeCategory?.advisory_note && (
                <div className="flex items-start gap-3 border-b border-[#C9D6CE] bg-[#DCE6DF]/60 px-6 py-4 text-[14px] leading-relaxed text-[#0B3B2E]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
                    aria-hidden="true"
                  />
                  <p>{activeCategory.advisory_note}</p>
                </div>
              )}

              {visibleCategoryEntries.length === 0 ? (
                <div className="px-6 py-10 text-center text-[15px] text-[#14231C]/75">
                  No places matched &ldquo;{search.trim()}&rdquo;. Try another
                  town, park, or beach name.
                </div>
              ) : (
                <div className="divide-y divide-[#DCE6DF]">
                  {visibleCategoryEntries.map((entry) => (
                    <div
                      key={`${entry.category_slug}-${entry.place_name}`}
                      className={cn(
                        "flex flex-col justify-between gap-3 px-6 py-4 transition-colors hover:bg-[#F7F5E9]/60 sm:flex-row sm:items-center",
                        !entry.is_available && "bg-[#F7F5E9]/80"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-sans text-[17px] font-bold text-[#0B3B2E]">
                            {entry.place_name}
                          </h4>
                          {normalizedQuery && (
                            <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-[12px] font-medium text-[#0B3B2E]">
                              {categoryNameBySlug.get(entry.category_slug) ??
                                entry.category_slug}
                            </span>
                          )}
                          {!entry.is_available && (
                            <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[12px] font-semibold text-amber-900">
                              Temporarily unavailable
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[#14231C]/80">
                          {entry.highlights}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-3">
                        {hasBestMonthsColumn && entry.best_months && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE6DF] px-3 py-1 text-[12px] font-semibold text-[#0B3B2E]">
                            <Calendar
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {entry.best_months}
                          </span>
                        )}

                        {entry.is_available && (
                          <Link
                            href={`/customise-trip?scope=sri-lanka&dest=${encodeURIComponent(
                              entry.place_name
                            )}&category=${encodeURIComponent(
                              categoryNameBySlug.get(entry.category_slug) ?? ""
                            )}`}
                            className="inline-flex min-h-9 items-center gap-1 text-[13px] font-semibold text-[#0B3B2E] underline-offset-4 hover:underline"
                          >
                            Plan with this
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODE 2: 9 Provinces */}
        {mode === "provinces" && (
          <div className="mt-8 space-y-6">
            {!normalizedQuery && (
              <>
                <div className="sm:hidden">
                  <label
                    htmlFor="sl-province-select"
                    className="block text-[13px] font-semibold text-[#0B3B2E]"
                  >
                    Choose a province
                  </label>
                  <select
                    id="sl-province-select"
                    value={selectedProvince}
                    onChange={(e) =>
                      setSelectedProvince(
                        e.target.value as SriLankaProvince | "all"
                      )
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-[15px] font-semibold text-[#0B3B2E]"
                  >
                    <option value="all">
                      All 9 Provinces ({destinations.length} places)
                    </option>
                    {SRI_LANKA_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov} ({provinceCounts.get(prov) ?? 0})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hidden flex-wrap gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => setSelectedProvince("all")}
                    className={cn(
                      "press-feedback min-h-10 rounded-full px-4 py-2 text-[13px] font-medium",
                      selectedProvince === "all"
                        ? "bg-[#0B3B2E] text-[#F7F5E9]"
                        : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E]"
                    )}
                  >
                    All 9 Provinces ({destinations.length})
                  </button>
                  {SRI_LANKA_PROVINCES.map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={() => setSelectedProvince(prov)}
                      className={cn(
                        "press-feedback min-h-10 rounded-full px-4 py-2 text-[13px] font-medium",
                        selectedProvince === prov
                          ? "bg-[#0B3B2E] text-[#F7F5E9]"
                          : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E]"
                      )}
                    >
                      {prov.replace(" Province", "")} (
                      {provinceCounts.get(prov) ?? 0})
                    </button>
                  ))}
                </div>
              </>
            )}

            {visibleProvincePlaces.length === 0 ? (
              <div className="rounded-3xl border border-[#C9D6CE] bg-white p-10 text-center text-[15px] text-[#14231C]/75">
                No Sri Lanka places matched &ldquo;{search.trim()}&rdquo;.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProvincePlaces.map((dest) => (
                  <div
                    key={dest.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#C9D6CE] bg-white p-5 transition-colors hover:border-[#0B3B2E]"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B3B2E]/80">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#0B3B2E]"
                          aria-hidden="true"
                        />
                        {dest.province}
                        {dest.secondary_province
                          ? ` · ${dest.secondary_province.replace(" Province", "")}`
                          : ""}
                      </span>
                      <h3 className="mt-1.5 font-sans text-[19px] font-bold text-[#0B3B2E]">
                        {dest.name}
                      </h3>
                      {dest.highlight && (
                        <p className="mt-1 text-[14px] leading-relaxed text-[#14231C]/75">
                          {dest.highlight}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#DCE6DF]">
                      <Link
                        href={`/customise-trip?scope=sri-lanka&dest=${encodeURIComponent(
                          dest.name
                        )}`}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0B3B2E] underline-offset-4 hover:underline"
                      >
                        Add to trip plan
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
