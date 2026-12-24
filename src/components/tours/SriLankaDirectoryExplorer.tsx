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
      className="border-t border-sage-border bg-sage py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-forest">
              Complete island guide · {destinations.length} places across 9
              provinces &amp; {categories.length} travel themes
            </p>
            <h2 className="mt-1.5 font-display text-heading font-normal leading-heading text-forest sm:text-display-sm lg:text-display-md">
              Explore Sri Lanka by <em className="italic">theme</em> or province
            </h2>
            <p className="mt-2 text-body-sm leading-relaxed text-ink/80">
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
              className="inline-flex rounded-full border border-sage-border bg-white p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "categories"}
                onClick={() => setMode("categories")}
                className={cn(
                  "press-feedback min-h-10 rounded-full px-4 py-2 text-sm font-semibold",
                  mode === "categories"
                    ? "bg-forest text-cream"
                    : "text-ink/80 hover:text-forest"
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
                  "press-feedback min-h-10 rounded-full px-4 py-2 text-sm font-semibold",
                  mode === "provinces"
                    ? "bg-forest text-cream"
                    : "text-ink/80 hover:text-forest"
                )}
              >
                9 Provinces
              </button>
            </div>

            <div className="relative min-w-58">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search a place, park, or beach..."
                aria-label="Search Sri Lanka places"
                className="min-h-11 w-full rounded-full border border-sage-border bg-white py-2 pl-10 pr-4 text-sm text-ink outline-none focus:border-forest"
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
                    className="block text-caption font-semibold text-forest"
                  >
                    Choose a category
                  </label>
                  <select
                    id="sl-category-select"
                    value={activeCategory?.slug ?? ""}
                    onChange={(e) => setSelectedCategorySlug(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-body-sm font-semibold text-forest"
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
                          "press-feedback min-h-10 rounded-full px-4 py-2 text-caption font-medium",
                          active
                            ? "bg-forest text-cream"
                            : "border border-sage-border bg-white text-ink hover:border-forest hover:text-forest"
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
            <div className="overflow-hidden rounded-3xl border border-sage-border bg-white shadow-xs">
              <div className="flex flex-col justify-between gap-4 border-b border-sage bg-cream/70 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-sans text-card font-bold text-forest">
                    {normalizedQuery
                      ? `Search results for "${search.trim()}"`
                      : activeCategory?.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink/75">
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
                    className="btn-main shrink-0 !px-5 !py-2.5 text-sm"
                  >
                    <Compass
                      className="h-4 w-4 text-sun-gold"
                      aria-hidden="true"
                    />
                    Plan a {activeCategory.name.split(" ")[0]} trip
                  </Link>
                )}
              </div>

              {!normalizedQuery && activeCategory?.advisory_note && (
                <div className="flex items-start gap-3 border-b border-sage-border bg-sage/60 px-6 py-4 text-sm leading-relaxed text-forest">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <p>{activeCategory.advisory_note}</p>
                </div>
              )}

              {visibleCategoryEntries.length === 0 ? (
                <div className="px-6 py-10 text-center text-body-sm text-ink/75">
                  No places matched &ldquo;{search.trim()}&rdquo;. Try another
                  town, park, or beach name.
                </div>
              ) : (
                <div className="divide-y divide-sage">
                  {visibleCategoryEntries.map((entry) => (
                    <div
                      key={`${entry.category_slug}-${entry.place_name}`}
                      className={cn(
                        "flex flex-col justify-between gap-3 px-6 py-4 transition-colors hover:bg-cream/60 sm:flex-row sm:items-center",
                        !entry.is_available && "bg-cream/80"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-sans text-body font-bold text-forest">
                            {entry.place_name}
                          </h4>
                          {normalizedQuery && (
                            <span className="rounded-full bg-sage px-2.5 py-0.5 text-xs font-medium text-forest">
                              {categoryNameBySlug.get(entry.category_slug) ??
                                entry.category_slug}
                            </span>
                          )}
                          {!entry.is_available && (
                            <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                              Temporarily unavailable
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink/80">
                          {entry.highlights}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-3">
                        {hasBestMonthsColumn && entry.best_months && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">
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
                            className="inline-flex min-h-9 items-center gap-1 text-caption font-semibold text-forest underline-offset-4 hover:underline"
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
                    className="block text-caption font-semibold text-forest"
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
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-body-sm font-semibold text-forest"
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
                      "press-feedback min-h-10 rounded-full px-4 py-2 text-caption font-medium",
                      selectedProvince === "all"
                        ? "bg-forest text-cream"
                        : "border border-sage-border bg-white text-ink hover:border-forest"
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
                        "press-feedback min-h-10 rounded-full px-4 py-2 text-caption font-medium",
                        selectedProvince === prov
                          ? "bg-forest text-cream"
                          : "border border-sage-border bg-white text-ink hover:border-forest"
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
              <div className="rounded-3xl border border-sage-border bg-white p-10 text-center text-body-sm text-ink/75">
                No Sri Lanka places matched &ldquo;{search.trim()}&rdquo;.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProvincePlaces.map((dest) => (
                  <div
                    key={dest.slug}
                    className="flex flex-col justify-between rounded-2xl border border-sage-border bg-white p-5 transition-colors hover:border-forest"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest/80">
                        <MapPin
                          className="h-3.5 w-3.5 text-forest"
                          aria-hidden="true"
                        />
                        {dest.province}
                        {dest.secondary_province
                          ? ` · ${dest.secondary_province.replace(" Province", "")}`
                          : ""}
                      </span>
                      <h3 className="mt-1.5 font-sans text-lead font-bold text-forest">
                        {dest.name}
                      </h3>
                      {dest.highlight && (
                        <p className="mt-1 text-sm leading-relaxed text-ink/75">
                          {dest.highlight}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-sage">
                      <Link
                        href={`/customise-trip?scope=sri-lanka&dest=${encodeURIComponent(
                          dest.name
                        )}`}
                        className="inline-flex items-center gap-1 text-caption font-semibold text-forest underline-offset-4 hover:underline"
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
