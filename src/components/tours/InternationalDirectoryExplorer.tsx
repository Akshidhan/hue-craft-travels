"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Globe2, Search, ShieldCheck } from "lucide-react";
import { CONTINENTS } from "@/data/destinations-catalogue";
import { cn } from "@/lib/utils";
import type {
  ContinentName,
  InternationalDestinationRecord,
} from "@/types/domain";

const VISA_SLUG_BY_COUNTRY: Record<string, string> = {
  japan: "japan",
  singapore: "singapore",
  malaysia: "malaysia",
  thailand: "thailand",
  india: "india",
  "dubai-uae": "uae",
  "united-kingdom": "united-kingdom",
  france: "france",
  germany: "germany",
  italy: "italy",
  spain: "spain",
  switzerland: "switzerland",
  australia: "australia",
  "new-zealand": "new-zealand",
};

interface InternationalDirectoryExplorerProps {
  destinations: InternationalDestinationRecord[];
}

export function InternationalDirectoryExplorer({
  destinations,
}: InternationalDirectoryExplorerProps) {
  const [continent, setContinent] = useState<ContinentName | "all">("all");
  const [search, setSearch] = useState("");

  const normalizedQuery = search.trim().toLowerCase();

  const continentCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of CONTINENTS) {
      map.set(c, destinations.filter((d) => d.continent === c).length);
    }
    return map;
  }, [destinations]);

  const filtered = useMemo(() => {
    return destinations.filter((dest) => {
      if (normalizedQuery) {
        return (
          dest.country_name.toLowerCase().includes(normalizedQuery) ||
          dest.continent.toLowerCase().includes(normalizedQuery)
        );
      }
      return continent === "all" || dest.continent === continent;
    });
  }, [continent, destinations, normalizedQuery]);

  const groupedByContinent = useMemo(() => {
    const groups: Array<{
      continent: ContinentName;
      countries: InternationalDestinationRecord[];
    }> = [];
    for (const c of CONTINENTS) {
      const items = filtered.filter((d) => d.continent === c);
      if (items.length > 0) {
        groups.push({ continent: c, countries: items });
      }
    }
    return groups;
  }, [filtered]);

  return (
    <section
      id="international-destinations"
      className="border-t border-[#C9D6CE] bg-[#DCE6DF] py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[14px] font-medium text-[#0B3B2E]">
              Worldwide network · {destinations.length} destinations across{" "}
              {CONTINENTS.length} continents
            </p>
            <h2 className="mt-1.5 font-display text-[34px] font-normal leading-[1.08] text-[#0B3B2E] sm:text-[44px] lg:text-[52px]">
              International destinations by{" "}
              <em className="italic">continent</em>
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#14231C]/80">
              Don&apos;t see a ready-made package above? Our Colombo team plans
              custom holidays, flights, hotels, and visa help across all{" "}
              {destinations.length} destinations below.
            </p>
          </div>

          <div className="relative min-w-[240px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B3B2E]/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search any country or continent..."
              aria-label="Search international destinations"
              className="min-h-11 w-full rounded-full border border-[#C9D6CE] bg-white py-2 pl-10 pr-4 text-[14px] text-[#14231C] outline-none focus:border-[#0B3B2E]"
            />
          </div>
        </div>

        {/* Continent Filter — Compact Select on Mobile, Pills on Tablet/Desktop */}
        {!normalizedQuery && (
          <div className="mt-8">
            <div className="sm:hidden">
              <label
                htmlFor="intl-continent-select"
                className="block text-[13px] font-semibold text-[#0B3B2E]"
              >
                Filter by continent
              </label>
              <select
                id="intl-continent-select"
                value={continent}
                onChange={(e) =>
                  setContinent(e.target.value as ContinentName | "all")
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-[15px] font-semibold text-[#0B3B2E]"
              >
                <option value="all">
                  All {CONTINENTS.length} Continents ({destinations.length})
                </option>
                {CONTINENTS.map((c) => (
                  <option key={c} value={c}>
                    {c} ({continentCounts.get(c) ?? 0})
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden flex-wrap gap-2 sm:flex">
              <button
                type="button"
                onClick={() => setContinent("all")}
                className={cn(
                  "press-feedback min-h-10 rounded-full px-4 py-2 text-[13px] font-medium",
                  continent === "all"
                    ? "bg-[#0B3B2E] text-[#F7F5E9]"
                    : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E]"
                )}
              >
                All continents ({destinations.length})
              </button>
              {CONTINENTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setContinent(c)}
                  className={cn(
                    "press-feedback min-h-10 rounded-full px-4 py-2 text-[13px] font-medium",
                    continent === c
                      ? "bg-[#0B3B2E] text-[#F7F5E9]"
                      : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E]"
                  )}
                >
                  {c} ({continentCounts.get(c) ?? 0})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Grouped Continent Cards */}
        {groupedByContinent.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#C9D6CE] bg-white p-10 text-center text-[15px] text-[#14231C]/75">
            No destinations matched &ldquo;{search.trim()}&rdquo;. You can still{" "}
            <Link
              href={`/customise-trip?scope=abroad&dest=${encodeURIComponent(
                search.trim()
              )}`}
              className="font-semibold text-[#0B3B2E] underline"
            >
              request a bespoke quote
            </Link>{" "}
            anywhere worldwide.
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {groupedByContinent.map((group) => (
              <div
                key={group.continent}
                className="rounded-3xl border border-[#C9D6CE] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#DCE6DF] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DCE6DF] text-[#0B3B2E]">
                      <Globe2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-[20px] font-bold text-[#0B3B2E]">
                      {group.continent}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#F7F5E9] px-3 py-1 text-[12px] font-semibold text-[#0B3B2E]">
                    {group.countries.length}{" "}
                    {group.countries.length === 1 ? "destination" : "destinations"}
                  </span>
                </div>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {group.countries.map((dest) => {
                    const visaSlug = VISA_SLUG_BY_COUNTRY[dest.slug];
                    return (
                      <div
                        key={dest.slug}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE6DF] bg-[#F7F5E9]/70 px-3.5 py-2.5 transition-colors hover:border-[#0B3B2E] hover:bg-white"
                      >
                        <Link
                          href={`/customise-trip?scope=abroad&dest=${encodeURIComponent(
                            dest.country_name
                          )}`}
                          className="group flex min-w-0 flex-1 items-center justify-between gap-2 text-[14px] font-semibold text-[#0B3B2E]"
                        >
                          <span className="truncate">{dest.country_name}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-[#0B3B2E]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0B3B2E]"
                            aria-hidden="true"
                          />
                        </Link>
                        {visaSlug && (
                          <Link
                            href={`/visa-services/${visaSlug}`}
                            title={`${dest.country_name} visa guide`}
                            aria-label={`${dest.country_name} visa guide`}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DCE6DF] px-2 py-0.5 text-[11px] font-semibold text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-[#F7F5E9]"
                          >
                            <ShieldCheck
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            Visa
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
