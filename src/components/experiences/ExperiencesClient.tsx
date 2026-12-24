"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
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

interface ExperiencesClientProps {
  initialExperiences?: Experience[];
}

export function ExperiencesClient({
  initialExperiences,
}: ExperiencesClientProps) {
  const [category, setCategory] = useState("all");
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const { data: allExperiences = [] } = useExperiencesQuery(
    undefined,
    initialExperiences
  );

  const experiences = useMemo(() => {
    if (category === "all") return allExperiences;
    const needle = category.toLowerCase();
    return allExperiences.filter(
      (exp) => exp.category.toLowerCase() === needle
    );
  }, [allExperiences, category]);

  return (
    <div className="section-container py-14">
      {/* Community Impact Note */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#C9D6CE] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <span className="rounded-2xl bg-[#DCE6DF] p-3.5 text-[#0B3B2E]">
            <HeartHandshake className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[14px] font-medium text-[#0B3B2E]">
              Community-positive travel
            </p>
            <h2 className="mt-1 font-display text-[32px] font-normal leading-[1.1] text-[#0B3B2E]">
              Supporting local <em className="italic">village</em> families
            </h2>
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#14231C]/80">
              Every experience channels fair, direct income to rural hosts,
              village cooks, Ceylon cinnamon peelers, wildlife naturalists, and
              heritage craftspeople.
            </p>
          </div>
        </div>
        <Link href="/customise-trip" className="btn-main shrink-0">
          <Compass className="h-4 w-4 text-[#E3B85C]" />
          Bundle into my trip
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
              "press-feedback min-h-11 rounded-full px-5 py-2.5 text-[14px] font-medium",
              category === cat
                ? "bg-[#0B3B2E] text-[#F7F5E9]"
                : "border border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
            )}
          >
            {cat === "all" ? "All 12 experiences" : cat}
          </button>
        ))}
      </div>

      {/* Experiences Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((exp) => (
          <article
            id={exp.slug}
            key={exp.slug}
            className="hover-card-subtle flex flex-col overflow-hidden rounded-2xl border border-[#C9D6CE] bg-white hover:border-[#0B3B2E]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
              <Image
                src={exp.image_url || "/images/exp-authentic.jpg"}
                alt={`${exp.title} — ${exp.category} in ${exp.location}, Sri Lanka`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B3B2E]/90 px-3 py-1 text-xs font-medium text-[#F7F5E9]">
                {exp.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-3 text-[14px] text-[#14231C]/75">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#0B3B2E]" />
                  {exp.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#0B3B2E]" />
                  {exp.duration}
                </span>
              </div>

              <h3 className="mt-2.5 font-sans text-[22px] font-bold leading-snug text-[#0B3B2E]">
                {exp.title}
              </h3>

              <p className="mt-2 text-[14px] leading-relaxed text-[#14231C]/80">
                {exp.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-[14px] text-[#14231C]">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="btn-main w-full !py-3 text-[15px]"
                >
                  Add to my trip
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
