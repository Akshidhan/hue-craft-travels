"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Clock, Compass, HeartHandshake, MapPin } from "lucide-react";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import { useExperiencesQuery } from "@/hooks/queries/use-catalog";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types/domain";

const EXPERIENCE_CATEGORIES = [
  "all",
  "Traditional village experiences",
  "Sri Lankan cooking classes",
  "Tea plantation visits",
  "Cinnamon production experiences",
  "Local fishing experiences",
  "Wildlife photography",
  "Birdwatching",
  "Hiking and trekking",
  "Cycling tours",
  "Cultural experiences",
  "Local food tours",
  "Rural homestays",
];

export function ExperiencesClient() {
  const [category, setCategory] = useState("all");
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const { data: experiences = [] } = useExperiencesQuery({ category });

  return (
    <div className="section-container py-14">
      {/* Community Impact Note */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#C6973F]/35 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <span className="rounded-2xl bg-[#E6F0EC] p-3.5 text-[#0B3B2E]">
            <HeartHandshake className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
              Community-Positive Tourism
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
              Supporting Local Sri Lankan Artisans, Farmers &amp; Families
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4E5D57] sm:text-sm">
              Every experience in our &ldquo;Discover Sri Lanka Differently&rdquo;
              collection channels fair, direct income to rural hosts, village
              cooks, cinnamon peelers, wildlife naturalists, and heritage
              craftspeople.
            </p>
          </div>
        </div>
        <Link
          href="/customise-trip"
          className="press-feedback inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-3 text-xs font-semibold text-[#FAF7F2] hover:bg-[#125442]"
        >
          <Compass className="h-4 w-4 text-[#C6973F]" />
          Bundle Into My Trip
        </Link>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {EXPERIENCE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "press-feedback min-h-11 rounded-full px-4 py-2.5 text-xs font-semibold",
              category === cat
                ? "bg-[#0B3B2E] text-[#FAF7F2]"
                : "border border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
            )}
          >
            {cat === "all" ? "All 12 Experiences" : cat}
          </button>
        ))}
      </div>

      {/* Experiences Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((exp) => (
          <article
            id={exp.slug}
            key={exp.slug}
            className="hover-card-subtle flex flex-col overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white shadow-xs hover:border-[#C6973F]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
              <Image
                src={exp.image_url || "/images/exp-authentic.jpg"}
                alt={`${exp.title} — ${exp.category} in ${exp.location}, Sri Lanka`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B3B2E]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E0B764]">
                {exp.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4E5D57]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#C6973F]" />
                  {exp.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#C6973F]" />
                  {exp.duration}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#0B3B2E]">
                {exp.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                {exp.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-[#17211E]">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B2E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="press-feedback min-h-11 w-full rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#125442]"
                >
                  Enquire / Add to Itinerary
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <QuickEnquiryModal
        open={Boolean(selectedExp)}
        onClose={() => setSelectedExp(null)}
        enquiryType="experience"
        subjectTitle={selectedExp?.title || "Sri Lanka Travel Experience"}
        sourcePage="/experiences"
        extraDetails={{
          experience_slug: selectedExp?.slug,
          location: selectedExp?.location,
          category: selectedExp?.category,
        }}
      />
    </div>
  );
}
