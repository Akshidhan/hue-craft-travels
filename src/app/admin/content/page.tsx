"use client";

import { useState } from "react";
import { Check, Loader2, Sparkles, Trash2, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { SubjectPopUploader } from "@/components/admin/SubjectPopUploader";
import { PopOutDestinationCard } from "@/components/common/PopOutDestinationCard";
import {
  useAdminContentMutations,
  useAdminContentQuery,
  useAdminMeQuery,
} from "@/hooks/admin/use-admin";
import { cn, formatCurrency } from "@/lib/utils";
import type {
  FeaturedDestination,
  SiteFaq,
  Testimonial,
  TourPackage,
  Vehicle,
  VisaCountry,
  VisaRegion,
} from "@/types/domain";

type ContentTab =
  | "featured_destinations"
  | "visa_countries"
  | "vehicles"
  | "tour_packages"
  | "testimonials"
  | "faqs";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminContentPage() {
  const { data: me } = useAdminMeQuery();
  const isAdmin = me?.role === "admin";
  const [tab, setTab] = useState<ContentTab>("featured_destinations");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [inlineBusyId, setInlineBusyId] = useState<string | null>(null);
  const [inlineNotice, setInlineNotice] = useState<string | null>(null);

  const featuredQuery = useAdminContentQuery<FeaturedDestination>(
    "featured_destinations"
  );
  const visasQuery = useAdminContentQuery<VisaCountry>("visa_countries");
  const vehiclesQuery = useAdminContentQuery<Vehicle>("vehicles");
  const toursQuery = useAdminContentQuery<TourPackage>("tour_packages");
  const testimonialsQuery = useAdminContentQuery<Testimonial>("testimonials");
  const faqsQuery = useAdminContentQuery<SiteFaq>("faqs");

  const featuredMut = useAdminContentMutations("featured_destinations");
  const visaMut = useAdminContentMutations("visa_countries");
  const vehicleMut = useAdminContentMutations("vehicles");
  const tourMut = useAdminContentMutations("tour_packages");
  const testimonialMut = useAdminContentMutations("testimonials");
  const faqMut = useAdminContentMutations("faqs");

  // New Featured Destination state
  const [destName, setDestName] = useState("");
  const [destRegion, setDestRegion] = useState("Sri Lanka");
  const [destHighlight, setDestHighlight] = useState("");
  const [destHref, setDestHref] = useState("/sri-lanka-tours");
  const [destIsLarge, setDestIsLarge] = useState(false);
  const [destBgUrl, setDestBgUrl] = useState("");
  const [destSubjectUrl, setDestSubjectUrl] = useState("");

  // New Visa Destination state
  const [visaRegionFilter, setVisaRegionFilter] = useState<string>("All");
  const [visaName, setVisaName] = useState("");
  const [visaRegion, setVisaRegion] = useState<VisaRegion>("Asia");
  const [visaFlagCode, setVisaFlagCode] = useState("");
  const [visaOfficialUrl, setVisaOfficialUrl] = useState("https://");
  const [visaProcessing, setVisaProcessing] = useState(
    "Typically 5 to 10 working days from submission."
  );
  const [visaOverview, setVisaOverview] = useState("");
  const [visaBgUrl, setVisaBgUrl] = useState("");
  const [visaSubjectUrl, setVisaSubjectUrl] = useState("");

  // New FAQ state
  const [faqCategory, setFaqCategory] = useState("General");
  const [faqQ, setFaqQ] = useState("");
  const [faqA, setFaqA] = useState("");

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", tab);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (res.ok && json.url) {
        setUploadedUrl(json.url);
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleInlineSubjectProcess(
    e: React.ChangeEvent<HTMLInputElement>,
    table: "featured_destinations" | "visa_countries",
    rowId: number,
    label: string
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `${table}-${rowId}`;
    setInlineBusyId(key);
    setInlineNotice(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append(
        "folder",
        table === "featured_destinations"
          ? "featured-destinations"
          : "visa-countries"
      );
      formData.append("softBlurBg", "true");

      const res = await fetch("/api/admin/process-subject", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Subject extraction failed");
      }

      const mut = table === "featured_destinations" ? featuredMut : visaMut;
      await mut.update.mutateAsync({
        id: rowId,
        patch: {
          bg_image_url: json.bgUrl,
          subject_image_url: json.subjectUrl,
        },
      });
      setInlineNotice(
        `Processed & updated 3D pop-out image for ${label} — live on homepage now.`
      );
    } catch (err) {
      setInlineNotice(
        err instanceof Error ? err.message : "Could not process image."
      );
    } finally {
      setInlineBusyId(null);
      e.target.value = "";
    }
  }

  const sortedFeatured = [...(featuredQuery.data ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order || a.id - b.id
  );

  const filteredVisas = [...(visasQuery.data ?? [])]
    .filter(
      (c) => visaRegionFilter === "All" || c.region === visaRegionFilter
    )
    .sort((a, b) => a.id - b.id);

  return (
    <AdminShell
      title="Content & Pop-Out Media Manager"
      subtitle="Add featured & visa destinations with automated subject detection, manage fleet supplier confirmations, tours, testimonials, and FAQs"
    >
      {/* Tabs + Quick Media Upload Utility */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["featured_destinations", "Featured Destinations (3D Pop-Out)"],
              ["visa_countries", "Visa Destinations (3D Pop-Out)"],
              ["vehicles", "Vehicles & Availability"],
              ["tour_packages", "Tour Packages"],
              ["testimonials", "Customer Feedback"],
              ["faqs", "FAQs"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "press-feedback rounded-full px-4 py-2 text-xs font-semibold",
                tab === id
                  ? "bg-[#0B3B2E] text-white"
                  : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E]"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6973F] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2E] transition-colors hover:bg-[#FAF7F2]">
          <Upload className="h-3.5 w-3.5 text-[#C6973F]" />
          {uploading ? "Uploading..." : "Raw Upload to Storage"}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {uploadedUrl && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-emerald-900">
          <div className="truncate">
            <strong>Uploaded to Supabase Storage (`media`):</strong>{" "}
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {uploadedUrl}
            </a>
          </div>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(uploadedUrl)}
            className="shrink-0 rounded-full bg-emerald-800 px-3 py-1 font-semibold text-white"
          >
            Copy URL
          </button>
        </div>
      )}

      {inlineNotice && (
        <div className="mb-6 rounded-2xl border border-[#C6973F]/50 bg-[#FFFDF8] px-4 py-3 text-xs font-medium text-[#0B3B2E]">
          {inlineNotice}
        </div>
      )}

      {/* TAB 1: Featured Destinations with Automated Subject Pop-Out Extraction */}
      {tab === "featured_destinations" && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!destName.trim()) return;
              featuredMut.create.mutate(
                {
                  slug: `${slugify(destName)}-${Date.now().toString().slice(-4)}`,
                  name: destName.trim(),
                  region: destRegion.trim() || "Sri Lanka",
                  highlight: destHighlight.trim(),
                  href: destHref.trim() || "/sri-lanka-tours",
                  bg_image_url: destBgUrl || "/images/hero-sigiriya-bg.jpg",
                  subject_image_url: destSubjectUrl,
                  is_large: destIsLarge,
                  sort_order: sortedFeatured.length + 1,
                  is_published: true,
                },
                {
                  onSuccess: () => {
                    setDestName("");
                    setDestHighlight("");
                    setDestBgUrl("");
                    setDestSubjectUrl("");
                    setDestIsLarge(false);
                    setInlineNotice(
                      "Added new Featured Destination with 3D pop-out subject — live on the homepage!"
                    );
                  },
                }
              );
            }}
            className="space-y-5 rounded-3xl border border-[#E3D9C8] bg-white p-6"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                Add Featured Destination
              </h2>
              <p className="mt-1 text-xs text-[#4E5D57]">
                Upload a photo below to automatically detect and isolate the
                main subject so it overflows out of the homepage card.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                value={destName}
                onChange={(e) => setDestName(e.target.value)}
                placeholder="Destination Name * (e.g., Mirissa)"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              />
              <input
                required
                value={destRegion}
                onChange={(e) => setDestRegion(e.target.value)}
                placeholder="Region * (e.g., South Coast)"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              />
              <select
                value={destHref}
                onChange={(e) => setDestHref(e.target.value)}
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              >
                <option value="/sri-lanka-tours">Link → Sri Lanka Tours</option>
                <option value="/international-tours">
                  Link → International Tours
                </option>
                <option value="/domestic-tours">Link → Domestic Tours</option>
                <option value="/experiences">Link → Experiences</option>
                <option value="/customise-trip">Link → Customise Trip</option>
              </select>
              <label className="flex items-center gap-2 rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#0B3B2E]">
                <input
                  type="checkbox"
                  checked={destIsLarge}
                  onChange={(e) => setDestIsLarge(e.target.checked)}
                  className="h-4 w-4 accent-[#0B3B2E]"
                />
                Large Spotlight Card
              </label>
              <input
                required
                value={destHighlight}
                onChange={(e) => setDestHighlight(e.target.value)}
                placeholder="Short highlight * (e.g., Blue whale watching & golden palm coves)"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-4"
              />
            </div>

            <SubjectPopUploader
              folder="featured-destinations"
              bgImageUrl={destBgUrl}
              subjectImageUrl={destSubjectUrl}
              previewTitle={destName || "New Destination"}
              previewBadge={destRegion || "Sri Lanka"}
              previewSubtitle={
                destHighlight || "Highlight text appears cleanly along the base"
              }
              previewSize={destIsLarge ? "large" : "medium"}
              onChange={({ bgImageUrl, subjectImageUrl }) => {
                setDestBgUrl(bgImageUrl);
                setDestSubjectUrl(subjectImageUrl);
              }}
            />

            <div className="flex items-center justify-between gap-4">
              {featuredMut.create.isError && (
                <p className="text-xs font-medium text-red-700">
                  {featuredMut.create.error.message}
                </p>
              )}
              <button
                type="submit"
                disabled={featuredMut.create.isPending || !destName.trim()}
                className="press-feedback ml-auto rounded-full bg-[#0B3B2E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#125442] disabled:opacity-50"
              >
                {featuredMut.create.isPending
                  ? "Saving..."
                  : "Save Featured Destination"}
              </button>
            </div>
          </form>

          {/* Existing Featured Destinations Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedFeatured.map((item) => {
              const busy =
                inlineBusyId === `featured_destinations-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E3D9C8] bg-white p-5"
                >
                  <PopOutDestinationCard
                    preview
                    title={item.name}
                    badge={item.region}
                    subtitle={item.highlight}
                    bgImageUrl={item.bg_image_url}
                    subjectImageUrl={item.subject_image_url}
                    size="compact"
                  />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1EAE0] pt-4">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6973F] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-semibold text-[#0B3B2E] hover:bg-[#FAF7F2]">
                      {busy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C6973F]" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-[#C6973F]" />
                      )}
                      {busy ? "Extracting..." : "Process New Photo"}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={busy}
                        onChange={(e) =>
                          handleInlineSubjectProcess(
                            e,
                            "featured_destinations",
                            item.id,
                            item.name
                          )
                        }
                        className="hidden"
                      />
                    </label>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          featuredMut.update.mutate({
                            id: item.id,
                            patch: { is_large: !item.is_large },
                          })
                        }
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                          item.is_large
                            ? "bg-[#C6973F] text-[#0B3B2E]"
                            : "border border-[#E3D9C8] text-[#4E5D57]"
                        )}
                      >
                        {item.is_large ? "Large" : "Std"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          featuredMut.update.mutate({
                            id: item.id,
                            patch: { is_published: !item.is_published },
                          })
                        }
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                          item.is_published
                            ? "bg-[#0B3B2E] text-white"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        {item.is_published ? "Live" : "Hidden"}
                      </button>

                      {isAdmin && (
                        <button
                          type="button"
                          aria-label={`Delete ${item.name}`}
                          onClick={() => featuredMut.remove.mutate(item.id)}
                          className="rounded-full p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Visa Destinations with Automated Subject Pop-Out Extraction */}
      {tab === "visa_countries" && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!visaName.trim()) return;
              visaMut.create.mutate(
                {
                  slug: slugify(visaName),
                  country_name: visaName.trim(),
                  region: visaRegion,
                  flag_code:
                    visaFlagCode.trim().toUpperCase().slice(0, 3) ||
                    visaName.trim().slice(0, 2).toUpperCase(),
                  overview:
                    visaOverview.trim() ||
                    `Official visa documentation guidance and checklist support for travellers visiting ${visaName.trim()}.`,
                  official_website_url:
                    visaOfficialUrl.trim() || "https://immigration.gov.lk",
                  supported_categories: [
                    "Tourist Visa Assistance",
                    "Business Visa Assistance",
                    "Visa Document Checking",
                    "Application Guidance",
                  ],
                  application_process: [
                    {
                      step: 1,
                      title: "Eligibility & Checklist Audit",
                      description:
                        "Verify passport validity, travel dates, and official category criteria.",
                    },
                    {
                      step: 2,
                      title: "Embassy / Portal Filing",
                      description:
                        "Submit complete documentation through the official embassy or visa centre.",
                    },
                  ],
                  document_checklist: [
                    "Valid passport (minimum 6 months validity)",
                    "Completed visa application form & compliant photos",
                    "Flight reservation & hotel booking confirmations",
                    "Recent 6 months bank statements & employment/business proof",
                  ],
                  government_fees_info:
                    "Published government fees vary by category and are confirmed via the official embassy portal.",
                  appointment_info:
                    "Advance appointment or online portal submission as directed by the embassy.",
                  processing_time_info: visaProcessing.trim(),
                  faqs: [],
                  bg_image_url:
                    visaBgUrl || "/images/popout/bg-japan-europe.jpg",
                  subject_image_url: visaSubjectUrl,
                  is_published: true,
                },
                {
                  onSuccess: () => {
                    setVisaName("");
                    setVisaFlagCode("");
                    setVisaOverview("");
                    setVisaBgUrl("");
                    setVisaSubjectUrl("");
                    setInlineNotice(
                      "Added new Visa Destination with 3D pop-out subject — live on homepage & /visa-services!"
                    );
                  },
                }
              );
            }}
            className="space-y-5 rounded-3xl border border-[#E3D9C8] bg-white p-6"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                Add Visa Destination (With Pop-Out Landmark)
              </h2>
              <p className="mt-1 text-xs text-[#4E5D57]">
                Add a new country guide or upload a landmark photo for any
                existing country below to automatically identify &amp; isolate
                its popping subject.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                value={visaName}
                onChange={(e) => setVisaName(e.target.value)}
                placeholder="Country Name * (e.g., Turkey)"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              />
              <select
                value={visaRegion}
                onChange={(e) => setVisaRegion(e.target.value as VisaRegion)}
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              >
                <option value="Asia">Asia</option>
                <option value="Middle East">Middle East</option>
                <option value="Europe">Europe</option>
                <option value="Other">Other</option>
              </select>
              <input
                value={visaFlagCode}
                onChange={(e) => setVisaFlagCode(e.target.value)}
                placeholder="ISO Code (e.g., TR)"
                maxLength={3}
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs uppercase"
              />
              <input
                required
                type="url"
                value={visaOfficialUrl}
                onChange={(e) => setVisaOfficialUrl(e.target.value)}
                placeholder="Official Immigration URL *"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
              />
              <input
                value={visaProcessing}
                onChange={(e) => setVisaProcessing(e.target.value)}
                placeholder="Processing Time Summary"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs sm:col-span-2"
              />
              <input
                value={visaOverview}
                onChange={(e) => setVisaOverview(e.target.value)}
                placeholder="Brief Visa Overview"
                className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs sm:col-span-2"
              />
            </div>

            <SubjectPopUploader
              folder="visa-countries"
              bgImageUrl={visaBgUrl}
              subjectImageUrl={visaSubjectUrl}
              previewTitle={visaName || "Country Name"}
              previewBadge={visaRegion}
              previewTopRightTag={
                visaFlagCode.toUpperCase() ||
                visaName.slice(0, 2).toUpperCase() ||
                "XX"
              }
              previewSubtitle={visaProcessing}
              previewSize="compact"
              onChange={({ bgImageUrl, subjectImageUrl }) => {
                setVisaBgUrl(bgImageUrl);
                setVisaSubjectUrl(subjectImageUrl);
              }}
            />

            <div className="flex items-center justify-between gap-4">
              {visaMut.create.isError && (
                <p className="text-xs font-medium text-red-700">
                  {visaMut.create.error.message}
                </p>
              )}
              <button
                type="submit"
                disabled={visaMut.create.isPending || !visaName.trim()}
                className="press-feedback ml-auto rounded-full bg-[#0B3B2E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#125442] disabled:opacity-50"
              >
                {visaMut.create.isPending ? "Saving..." : "Add Visa Country"}
              </button>
            </div>
          </form>

          {/* Existing Visa Countries with 1-Click Auto-Extract Photo Upload */}
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                Existing Visa Destinations ({filteredVisas.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {["All", "Asia", "Middle East", "Europe", "Other"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setVisaRegionFilter(r)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-semibold",
                      visaRegionFilter === r
                        ? "bg-[#0B3B2E] text-white"
                        : "border border-[#E3D9C8] bg-white text-[#4E5D57]"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVisas.map((country) => {
                const busy = inlineBusyId === `visa_countries-${country.id}`;
                return (
                  <div
                    key={country.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#E3D9C8] bg-white p-5"
                  >
                    <PopOutDestinationCard
                      preview
                      title={country.country_name}
                      badge={country.region}
                      topRightTag={country.flag_code}
                      subtitle={country.processing_time_info}
                      bgImageUrl={
                        country.bg_image_url ||
                        "/images/popout/bg-japan-europe.jpg"
                      }
                      subjectImageUrl={country.subject_image_url}
                      size="compact"
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1EAE0] pt-4">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6973F] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-semibold text-[#0B3B2E] hover:bg-[#FAF7F2]">
                        {busy ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C6973F]" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 text-[#C6973F]" />
                        )}
                        {busy
                          ? "Extracting subject..."
                          : country.subject_image_url
                            ? "Replace Pop-Out Photo"
                            : "Upload & Extract Subject"}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={busy}
                          onChange={(e) =>
                            handleInlineSubjectProcess(
                              e,
                              "visa_countries",
                              country.id,
                              country.country_name
                            )
                          }
                          className="hidden"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() =>
                          visaMut.update.mutate({
                            id: country.id,
                            patch: { is_published: !country.is_published },
                          })
                        }
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-semibold",
                          country.is_published
                            ? "bg-[#0B3B2E] text-white"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        {country.is_published ? "Published" : "Draft"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Vehicles (with Supplier Confirmed Availability Toggle) */}
      {tab === "vehicles" && (
        <div className="space-y-3">
          <h2 className="sr-only">Manage Vehicle Fleet Availability</h2>
          {(vehiclesQuery.data ?? []).map((v) => (
            <div
              key={v.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E3D9C8] bg-white p-5"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  {v.name}
                </h3>
                <p className="text-xs text-[#4E5D57]">
                  Category: {v.category} · {v.seating_capacity} seats ·{" "}
                  {formatCurrency(v.daily_rate_lkr, "LKR")}/day
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  vehicleMut.update.mutate({
                    id: v.id,
                    patch: {
                      supplier_confirmed_available:
                        !v.supplier_confirmed_available,
                    },
                  })
                }
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  v.supplier_confirmed_available
                    ? "bg-emerald-700 text-white"
                    : "border border-[#E3D9C8] bg-[#FAF7F2] text-[#4E5D57]"
                )}
              >
                {v.supplier_confirmed_available && (
                  <Check className="h-3.5 w-3.5" />
                )}
                {v.supplier_confirmed_available
                  ? "Supplier Confirmed Available"
                  : "On Request (Click to Confirm)"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Tour Packages */}
      {tab === "tour_packages" && (
        <div className="space-y-3">
          <h2 className="sr-only">Manage Tour Packages</h2>
          {(toursQuery.data ?? []).map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E3D9C8] bg-white p-5"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C6973F]">
                  {t.tour_type} · {t.destination}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  {t.title}
                </h3>
                <p className="text-xs text-[#4E5D57]">
                  {t.duration_days}D/{t.duration_nights}N ·{" "}
                  {formatCurrency(t.starting_price, t.currency)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    tourMut.update.mutate({
                      id: t.id,
                      patch: { is_featured: !t.is_featured },
                    })
                  }
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold",
                    t.is_featured
                      ? "bg-[#C6973F] text-[#0B3B2E]"
                      : "border border-[#E3D9C8] text-[#4E5D57]"
                  )}
                >
                  {t.is_featured ? "Featured" : "Set Featured"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    tourMut.update.mutate({
                      id: t.id,
                      patch: { is_published: !t.is_published },
                    })
                  }
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold",
                    t.is_published
                      ? "bg-[#0B3B2E] text-white"
                      : "bg-red-100 text-red-700"
                  )}
                >
                  {t.is_published ? "Published" : "Draft"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: Customer Feedback / Testimonials */}
      {tab === "testimonials" && (
        <div className="space-y-3">
          {(testimonialsQuery.data ?? []).map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#E3D9C8] bg-white p-5"
            >
              <div className="max-w-2xl">
                <p className="text-sm font-bold text-[#0B3B2E]">
                  {item.customer_name} ({item.origin_country}) · {item.rating}/5 ★
                </p>
                <p className="text-xs text-[#C6973F]">{item.trip_type}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  testimonialMut.update.mutate({
                    id: item.id,
                    patch: { is_approved: !item.is_approved },
                  })
                }
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold",
                  item.is_approved
                    ? "bg-emerald-700 text-white"
                    : "bg-[#C6973F] text-[#0B3B2E]"
                )}
              >
                {item.is_approved ? "Approved & Live" : "Approve to Publish"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 6: FAQs */}
      {tab === "faqs" && (
        <div className="space-y-6">
          <h2 className="sr-only">Manage Frequently Asked Questions</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              faqMut.create.mutate(
                {
                  category: faqCategory,
                  question: faqQ,
                  answer: faqA,
                  sort_order: (faqsQuery.data?.length || 0) + 1,
                  is_published: true,
                },
                {
                  onSuccess: () => {
                    setFaqQ("");
                    setFaqA("");
                  },
                }
              );
            }}
            className="grid gap-3 rounded-2xl border border-[#E3D9C8] bg-white p-5 sm:grid-cols-3"
          >
            <input
              value={faqCategory}
              onChange={(e) => setFaqCategory(e.target.value)}
              placeholder="Category"
              className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
            <input
              required
              value={faqQ}
              onChange={(e) => setFaqQ(e.target.value)}
              placeholder="Question *"
              className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3 py-2 text-xs sm:col-span-2"
            />
            <textarea
              required
              rows={2}
              value={faqA}
              onChange={(e) => setFaqA(e.target.value)}
              placeholder="Answer *"
              className="rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3 py-2 text-xs sm:col-span-3"
            />
            <button
              type="submit"
              className="w-fit rounded-full bg-[#0B3B2E] px-5 py-2 text-xs font-semibold text-white"
            >
              Add FAQ
            </button>
          </form>

          <div className="space-y-2.5">
            {(faqsQuery.data ?? []).map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#E3D9C8] bg-white p-5"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#C6973F]">
                    {f.category}
                  </span>
                  <h3 className="text-sm font-semibold text-[#0B3B2E]">
                    {f.question}
                  </h3>
                  <p className="mt-1 text-xs text-[#4E5D57]">{f.answer}</p>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => faqMut.remove.mutate(f.id)}
                    className="text-xs font-semibold text-red-700 hover:underline"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
