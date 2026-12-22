"use client";

import { useState } from "react";
import { Check, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  useAdminContentMutations,
  useAdminContentQuery,
} from "@/hooks/admin/use-admin";
import { cn, formatCurrency } from "@/lib/utils";
import type { SiteFaq, Testimonial, TourPackage, Vehicle } from "@/types/domain";

type ContentTab = "vehicles" | "tour_packages" | "testimonials" | "faqs";

export default function AdminContentPage() {
  const [tab, setTab] = useState<ContentTab>("vehicles");
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const vehiclesQuery = useAdminContentQuery<Vehicle>("vehicles");
  const toursQuery = useAdminContentQuery<TourPackage>("tour_packages");
  const testimonialsQuery = useAdminContentQuery<Testimonial>("testimonials");
  const faqsQuery = useAdminContentQuery<SiteFaq>("faqs");

  const vehicleMut = useAdminContentMutations("vehicles");
  const tourMut = useAdminContentMutations("tour_packages");
  const testimonialMut = useAdminContentMutations("testimonials");
  const faqMut = useAdminContentMutations("faqs");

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

  return (
    <AdminShell
      title="Content & Media Manager"
      subtitle="Manage supplier-confirmed vehicle availability, tour packages, customer testimonials, FAQs, and Supabase Storage media"
    >
      {/* Tabs + Media Upload Utility */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["vehicles", "Vehicles & Supplier Availability"],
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
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                tab === id
                  ? "bg-[#0B3B2E] text-white"
                  : "border border-[#E3D9C8] bg-white text-[#4E5D57]"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6973F] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2E] transition-colors hover:bg-[#FAF7F2]">
          <Upload className="h-3.5 w-3.5 text-[#C6973F]" />
          {uploading ? "Uploading to media..." : "Upload Image to Storage"}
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
            <a href={uploadedUrl} target="_blank" rel="noopener noreferrer" className="underline">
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

      {/* TAB 1: Vehicles (with Supplier Confirmed Availability Toggle) */}
      {tab === "vehicles" && (
        <div className="space-y-3">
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
                {v.supplier_confirmed_available && <Check className="h-3.5 w-3.5" />}
                {v.supplier_confirmed_available
                  ? "Supplier Confirmed Available"
                  : "On Request (Click to Confirm)"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Tour Packages */}
      {tab === "tour_packages" && (
        <div className="space-y-3">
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

      {/* TAB 3: Customer Feedback / Testimonials */}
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

      {/* TAB 4: FAQs */}
      {tab === "faqs" && (
        <div className="space-y-6">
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
                <button
                  type="button"
                  onClick={() => faqMut.remove.mutate(f.id)}
                  className="text-xs font-semibold text-red-700 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
