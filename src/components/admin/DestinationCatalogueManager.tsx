"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  Globe2,
  Lock,
  MapPin,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  CONTINENTS,
  SRI_LANKA_PROVINCES,
} from "@/data/destinations-catalogue";
import {
  useAdminContentMutations,
  useAdminContentQuery,
} from "@/hooks/admin/use-admin";
import { cn } from "@/lib/utils";
import type {
  ContinentName,
  InternationalDestinationRecord,
  SriLankaCategoryPlaceRecord,
  SriLankaCategoryRecord,
  SriLankaDestinationRecord,
  SriLankaProvince,
} from "@/types/domain";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface DestinationCatalogueManagerProps {
  isAdmin: boolean;
  onNotice: (message: string) => void;
}

export function DestinationCatalogueManager({
  isAdmin,
  onNotice,
}: DestinationCatalogueManagerProps) {
  const [subTab, setSubTab] = useState<
    "international" | "provinces" | "categories"
  >("categories");
  const [search, setSearch] = useState("");

  // Queries & Mutations for the 4 catalogue tables
  const intlQuery = useAdminContentQuery<InternationalDestinationRecord>(
    "international_destinations"
  );
  const provinceQuery = useAdminContentQuery<SriLankaDestinationRecord>(
    "sri_lanka_destinations"
  );
  const categoriesQuery = useAdminContentQuery<SriLankaCategoryRecord>(
    "sri_lanka_categories"
  );
  const catPlacesQuery = useAdminContentQuery<SriLankaCategoryPlaceRecord>(
    "sri_lanka_category_places"
  );

  const intlMut = useAdminContentMutations("international_destinations");
  const provinceMut = useAdminContentMutations("sri_lanka_destinations");
  const catMut = useAdminContentMutations("sri_lanka_categories");
  const catPlaceMut = useAdminContentMutations("sri_lanka_category_places");

  // Sub-tab 1: International filter + add form
  const [continentFilter, setContinentFilter] = useState<string>("All");
  const [newCountry, setNewCountry] = useState("");
  const [newContinent, setNewContinent] = useState<ContinentName>("Asia");

  // Sub-tab 2: Sri Lanka Province filter + add form
  const [provinceFilter, setProvinceFilter] = useState<string>("All");
  const [newPlaceName, setNewPlaceName] = useState("");
  const [newPlaceProvince, setNewPlaceProvince] =
    useState<SriLankaProvince>("Central Province");
  const [newPlaceHighlight, setNewPlaceHighlight] = useState("");

  // Sub-tab 3: Sri Lanka 18 Categories filter + add form + inline staff note drafts
  const sortedCategories = useMemo(
    () =>
      [...(categoriesQuery.data ?? [])].sort(
        (a, b) => a.sort_order - b.sort_order || a.id - b.id
      ),
    [categoriesQuery.data]
  );

  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(
    "wildlife-tourism"
  );
  const activeCategorySlug =
    sortedCategories.some((c) => c.slug === selectedCategorySlug)
      ? selectedCategorySlug
      : (sortedCategories[0]?.slug ?? "wildlife-tourism");
  const activeCategory = sortedCategories.find(
    (c) => c.slug === activeCategorySlug
  );

  const [newCatPlaceName, setNewCatPlaceName] = useState("");
  const [newCatPlaceHighlights, setNewCatPlaceHighlights] = useState("");
  const [newCatPlaceMonths, setNewCatPlaceMonths] = useState("");
  const [newCatPlaceStaffNote, setNewCatPlaceStaffNote] = useState("");
  const [staffNoteDrafts, setStaffNoteDrafts] = useState<
    Record<number, string>
  >({});
  const [advisoryDrafts, setAdvisoryDrafts] = useState<Record<number, string>>(
    {}
  );

  const q = search.trim().toLowerCase();

  const filteredIntl = useMemo(() => {
    return [...(intlQuery.data ?? [])]
      .filter((d) => {
        if (continentFilter !== "All" && d.continent !== continentFilter) {
          return false;
        }
        if (q) {
          return (
            d.country_name.toLowerCase().includes(q) ||
            d.continent.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort(
        (a, b) =>
          a.continent.localeCompare(b.continent) ||
          a.sort_order - b.sort_order ||
          a.country_name.localeCompare(b.country_name)
      );
  }, [continentFilter, intlQuery.data, q]);

  const filteredProvinces = useMemo(() => {
    return [...(provinceQuery.data ?? [])]
      .filter((d) => {
        if (
          provinceFilter !== "All" &&
          d.province !== provinceFilter &&
          d.secondary_province !== provinceFilter
        ) {
          return false;
        }
        if (q) {
          return (
            d.name.toLowerCase().includes(q) ||
            d.province.toLowerCase().includes(q) ||
            d.highlight.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort(
        (a, b) =>
          a.province.localeCompare(b.province) ||
          a.sort_order - b.sort_order ||
          a.name.localeCompare(b.name)
      );
  }, [provinceFilter, provinceQuery.data, q]);

  const filteredCategoryPlaces = useMemo(() => {
    return [...(catPlacesQuery.data ?? [])]
      .filter((entry) => {
        if (q) {
          return (
            entry.place_name.toLowerCase().includes(q) ||
            entry.highlights.toLowerCase().includes(q) ||
            (entry.staff_note ?? "").toLowerCase().includes(q)
          );
        }
        return entry.category_slug === activeCategorySlug;
      })
      .sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  }, [activeCategorySlug, catPlacesQuery.data, q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C9D6CE] bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              [
                "categories",
                `Sri Lanka 18 Categories (${catPlacesQuery.data?.length ?? 0})`,
              ],
              [
                "provinces",
                `Sri Lanka 9 Provinces (${provinceQuery.data?.length ?? 0})`,
              ],
              [
                "international",
                `International 6 Continents (${intlQuery.data?.length ?? 0})`,
              ],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSubTab(id);
                setSearch("");
              }}
              className={cn(
                "press-feedback rounded-full px-4 py-2 text-xs font-semibold",
                subTab === id
                  ? "bg-[#0B3B2E] text-white"
                  : "border border-[#C9D6CE] bg-[#F7F5E9] text-[#0B3B2E] hover:border-[#0B3B2E]"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#14231C]/55" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalogue..."
            className="w-full rounded-full border border-[#C9D6CE] bg-[#F7F5E9] py-2 pl-8 pr-3 text-xs text-[#14231C] outline-none focus:border-[#0B3B2E]"
          />
        </div>
      </div>

      {/* SUB-TAB 1: SRI LANKA 18 CATEGORIES & PLACES (WITH PRIVATE STAFF NOTES + AVAILABILITY) */}
      {subTab === "categories" && (
        <div className="space-y-5">
          {/* Category Selector + Public Advisory Editor */}
          <div className="rounded-2xl border border-[#C9D6CE] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-sans text-lg font-bold text-[#0B3B2E]">
                  Sri Lanka Places by Category &amp; Staff Advisories
                </h2>
                <p className="text-xs text-[#14231C]/70">
                  Toggle route availability (e.g. Kandy–Ella train once restored)
                  and manage private staff-only tips (never shown to public
                  visitors).
                </p>
              </div>
              <select
                value={activeCategorySlug}
                onChange={(e) => setSelectedCategorySlug(e.target.value)}
                aria-label="Select Sri Lanka category"
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2 text-xs font-semibold text-[#0B3B2E]"
              >
                {sortedCategories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.sort_order}. {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {activeCategory && (
              <div className="rounded-xl border border-[#DCE6DF] bg-[#F7F5E9] p-3.5">
                <label className="block text-[11px] font-semibold text-[#0B3B2E]">
                  Public Travel Update Banner for &ldquo;{activeCategory.name}
                  &rdquo; (leave blank if none)
                </label>
                <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={
                      advisoryDrafts[activeCategory.id] ??
                      activeCategory.advisory_note
                    }
                    onChange={(e) =>
                      setAdvisoryDrafts((prev) => ({
                        ...prev,
                        [activeCategory.id]: e.target.value,
                      }))
                    }
                    placeholder="Optional public traveller advisory (e.g. rail status or monsoon season note)..."
                    className="flex-1 rounded-xl border border-[#C9D6CE] bg-white px-3 py-2 text-xs text-[#14231C]"
                  />
                  <button
                    type="button"
                    disabled={catMut.update.isPending}
                    onClick={() => {
                      const nextNote = (
                        advisoryDrafts[activeCategory.id] ??
                        activeCategory.advisory_note
                      ).trim();
                      catMut.update.mutate(
                        {
                          id: activeCategory.id,
                          patch: { advisory_note: nextNote },
                        },
                        {
                          onSuccess: () =>
                            onNotice(
                              `Updated public advisory for ${activeCategory.name}.`
                            ),
                        }
                      );
                    }}
                    className="rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
                  >
                    Save Banner
                  </button>
                </div>
              </div>
            )}

            {/* Add New Place to Selected Category */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCatPlaceName.trim() || !newCatPlaceHighlights.trim()) {
                  return;
                }
                catPlaceMut.create.mutate(
                  {
                    category_slug: activeCategorySlug,
                    place_name: newCatPlaceName.trim(),
                    highlights: newCatPlaceHighlights.trim(),
                    best_months: newCatPlaceMonths.trim(),
                    staff_note: newCatPlaceStaffNote.trim(),
                    is_available: true,
                    sort_order: filteredCategoryPlaces.length + 1,
                    is_published: true,
                  },
                  {
                    onSuccess: () => {
                      setNewCatPlaceName("");
                      setNewCatPlaceHighlights("");
                      setNewCatPlaceMonths("");
                      setNewCatPlaceStaffNote("");
                      onNotice(
                        `Added "${newCatPlaceName.trim()}" to ${activeCategory?.name ?? activeCategorySlug}.`
                      );
                    },
                  }
                );
              }}
              className="grid gap-2.5 border-t border-[#DCE6DF] pt-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              <input
                required
                value={newCatPlaceName}
                onChange={(e) => setNewCatPlaceName(e.target.value)}
                placeholder="Place / Route name *"
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
              />
              <input
                required
                value={newCatPlaceHighlights}
                onChange={(e) => setNewCatPlaceHighlights(e.target.value)}
                placeholder="What for / Highlights *"
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
              />
              <input
                value={newCatPlaceMonths}
                onChange={(e) => setNewCatPlaceMonths(e.target.value)}
                placeholder="Best months (optional)"
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
              />
              <input
                value={newCatPlaceStaffNote}
                onChange={(e) => setNewCatPlaceStaffNote(e.target.value)}
                placeholder="Private staff-only note (optional)"
                className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
              />
              <button
                type="submit"
                disabled={catPlaceMut.create.isPending}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
              >
                <Plus className="h-3.5 w-3.5 text-[#E3B85C]" />
                Add Place
              </button>
            </form>
          </div>

          {/* Ranked Category Entries List */}
          <div className="space-y-2.5">
            {filteredCategoryPlaces.map((entry) => {
              const noteDraft =
                staffNoteDrafts[entry.id] ?? (entry.staff_note || "");
              const noteChanged =
                staffNoteDrafts[entry.id] !== undefined &&
                staffNoteDrafts[entry.id].trim() !==
                  (entry.staff_note || "").trim();

              return (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-[#C9D6CE] bg-white p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-sans text-base font-bold text-[#0B3B2E]">
                          {entry.place_name}
                        </h3>
                        {entry.best_months && (
                          <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B3B2E]">
                            {entry.best_months}
                          </span>
                        )}
                        {!entry.is_available && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-300">
                            <AlertTriangle className="h-3 w-3" />
                            Unavailable to sell
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#14231C]/75">
                        {entry.highlights}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          catPlaceMut.update.mutate(
                            {
                              id: entry.id,
                              patch: { is_available: !entry.is_available },
                            },
                            {
                              onSuccess: () =>
                                onNotice(
                                  `Marked "${entry.place_name}" as ${
                                    !entry.is_available
                                      ? "Available"
                                      : "Temporarily Unavailable"
                                  }.`
                                ),
                            }
                          )
                        }
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold",
                          entry.is_available
                            ? "border border-[#C9D6CE] bg-[#F7F5E9] text-[#0B3B2E]"
                            : "bg-amber-200 text-amber-950"
                        )}
                      >
                        {entry.is_available ? (
                          <>
                            <Check className="h-3 w-3" /> Available
                          </>
                        ) : (
                          "Paused"
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          catPlaceMut.update.mutate({
                            id: entry.id,
                            patch: { is_published: !entry.is_published },
                          })
                        }
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-semibold",
                          entry.is_published
                            ? "bg-[#0B3B2E] text-white"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        {entry.is_published ? "Live" : "Hidden"}
                      </button>

                      {isAdmin && (
                        <button
                          type="button"
                          aria-label={`Delete ${entry.place_name}`}
                          onClick={() => catPlaceMut.remove.mutate(entry.id)}
                          className="rounded-full p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Private Staff-Only Note Field */}
                  <div className="flex flex-col gap-2 rounded-xl border border-[#DCE6DF] bg-[#F7F5E9]/80 p-2.5 sm:flex-row sm:items-center">
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#0B3B2E]">
                      <Lock className="h-3 w-3" />
                      Staff-only note:
                    </span>
                    <input
                      value={noteDraft}
                      onChange={(e) =>
                        setStaffNoteDrafts((prev) => ({
                          ...prev,
                          [entry.id]: e.target.value,
                        }))
                      }
                      placeholder="Internal guidance (hidden from public website)..."
                      className="flex-1 bg-transparent text-xs text-[#14231C] outline-none"
                    />
                    {noteChanged && (
                      <button
                        type="button"
                        onClick={() =>
                          catPlaceMut.update.mutate(
                            {
                              id: entry.id,
                              patch: { staff_note: noteDraft.trim() },
                            },
                            {
                              onSuccess: () => {
                                onNotice(
                                  `Saved private staff note for ${entry.place_name}.`
                                );
                                setStaffNoteDrafts((prev) => {
                                  const next = { ...prev };
                                  delete next[entry.id];
                                  return next;
                                });
                              },
                            }
                          )
                        }
                        className="rounded-full bg-[#C6923C] px-3 py-1 text-[11px] font-semibold text-[#14231C]"
                      >
                        Save Note
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SRI LANKA 9 PROVINCES */}
      {subTab === "provinces" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPlaceName.trim()) return;
              provinceMut.create.mutate(
                {
                  slug: slugify(newPlaceName),
                  name: newPlaceName.trim(),
                  province: newPlaceProvince,
                  highlight: newPlaceHighlight.trim(),
                  sort_order: (provinceQuery.data?.length ?? 0) + 1,
                  is_published: true,
                },
                {
                  onSuccess: () => {
                    onNotice(
                      `Added "${newPlaceName.trim()}" to ${newPlaceProvince}.`
                    );
                    setNewPlaceName("");
                    setNewPlaceHighlight("");
                  },
                }
              );
            }}
            className="grid gap-3 rounded-2xl border border-[#C9D6CE] bg-white p-5 sm:grid-cols-4"
          >
            <input
              required
              value={newPlaceName}
              onChange={(e) => setNewPlaceName(e.target.value)}
              placeholder="New Sri Lanka place *"
              className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
            />
            <select
              value={newPlaceProvince}
              onChange={(e) =>
                setNewPlaceProvince(e.target.value as SriLankaProvince)
              }
              className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
            >
              {SRI_LANKA_PROVINCES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <input
              value={newPlaceHighlight}
              onChange={(e) => setNewPlaceHighlight(e.target.value)}
              placeholder="Short highlight"
              className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
            />
            <button
              type="submit"
              disabled={provinceMut.create.isPending}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E3B85C]" />
              Add Place
            </button>
          </form>

          <div className="flex flex-wrap gap-1.5">
            {["All", ...SRI_LANKA_PROVINCES].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setProvinceFilter(p)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold",
                  provinceFilter === p
                    ? "bg-[#0B3B2E] text-white"
                    : "border border-[#C9D6CE] bg-white text-[#14231C]/75"
                )}
              >
                {p === "All" ? "All Provinces" : p.replace(" Province", "")}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProvinces.map((place) => (
              <div
                key={place.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C9D6CE] bg-white p-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3B2E]/80">
                    <MapPin className="h-3 w-3" />
                    {place.province}
                    {place.secondary_province
                      ? ` · ${place.secondary_province.replace(" Province", "")}`
                      : ""}
                  </span>
                  <h3 className="mt-1 font-sans text-base font-bold text-[#0B3B2E]">
                    {place.name}
                  </h3>
                  {place.highlight && (
                    <p className="mt-0.5 text-xs text-[#14231C]/70">
                      {place.highlight}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#DCE6DF] pt-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      provinceMut.update.mutate({
                        id: place.id,
                        patch: { is_published: !place.is_published },
                      })
                    }
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-semibold",
                      place.is_published
                        ? "bg-[#0B3B2E] text-white"
                        : "bg-red-100 text-red-700"
                    )}
                  >
                    {place.is_published ? "Live" : "Hidden"}
                  </button>

                  {isAdmin && (
                    <button
                      type="button"
                      aria-label={`Delete ${place.name}`}
                      onClick={() => provinceMut.remove.mutate(place.id)}
                      className="rounded-full p-1.5 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: INTERNATIONAL 6 CONTINENTS */}
      {subTab === "international" && (
        <div className="space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCountry.trim()) return;
              intlMut.create.mutate(
                {
                  slug: slugify(newCountry),
                  country_name: newCountry.trim(),
                  continent: newContinent,
                  sort_order: (intlQuery.data?.length ?? 0) + 1,
                  is_published: true,
                },
                {
                  onSuccess: () => {
                    onNotice(
                      `Added "${newCountry.trim()}" to ${newContinent}.`
                    );
                    setNewCountry("");
                  },
                }
              );
            }}
            className="grid gap-3 rounded-2xl border border-[#C9D6CE] bg-white p-5 sm:grid-cols-3"
          >
            <input
              required
              value={newCountry}
              onChange={(e) => setNewCountry(e.target.value)}
              placeholder="New international country *"
              className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
            />
            <select
              value={newContinent}
              onChange={(e) =>
                setNewContinent(e.target.value as ContinentName)
              }
              className="rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3 py-2 text-xs text-[#14231C]"
            >
              {CONTINENTS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={intlMut.create.isPending}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125442]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E3B85C]" />
              Add Country
            </button>
          </form>

          <div className="flex flex-wrap gap-1.5">
            {["All", ...CONTINENTS].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setContinentFilter(c)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold",
                  continentFilter === c
                    ? "bg-[#0B3B2E] text-white"
                    : "border border-[#C9D6CE] bg-white text-[#14231C]/75"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredIntl.map((dest) => (
              <div
                key={dest.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#C9D6CE] bg-white px-4 py-3"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0B3B2E]/75">
                    <Globe2 className="h-3 w-3" />
                    {dest.continent}
                  </span>
                  <p className="truncate font-sans text-sm font-bold text-[#0B3B2E]">
                    {dest.country_name}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      intlMut.update.mutate({
                        id: dest.id,
                        patch: { is_published: !dest.is_published },
                      })
                    }
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      dest.is_published
                        ? "bg-[#0B3B2E] text-white"
                        : "bg-red-100 text-red-700"
                    )}
                  >
                    {dest.is_published ? "Live" : "Hidden"}
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      aria-label={`Delete ${dest.country_name}`}
                      onClick={() => intlMut.remove.mutate(dest.id)}
                      className="rounded-full p-1 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
