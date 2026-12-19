"use client";

import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { useExperiencesQuery } from "@/hooks/queries/use-catalog";

export function UniqueExperiencesSection() {
  const { data: experiences = [] } = useExperiencesQuery({ featured: true });

  return (
    <section className="bg-[#0B3B2E] py-20 text-[#FAF7F2]">
      <div className="section-container">
        <SectionHeading
          eyebrow="Discover Sri Lanka Differently"
          title="Authentic Experiences Supporting Local Communities"
          subtitle="Go beyond standard sightseeing — peel true Ceylon cinnamon with village artisans, cook clay-pot curries over wood fire, trek The Pekoe Trail, and wake up in rural highland homestays."
          actionHref="/experiences"
          actionLabel="All 12 Experiences"
          theme="dark"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.slice(0, 6).map((exp) => (
            <Link
              key={exp.slug}
              href={`/experiences#${exp.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#FAF7F2]/15 bg-[#0F4939] transition hover:-translate-y-1 hover:border-[#C6973F]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={exp.image_url || "/images/exp-authentic.jpg"}
                  alt={exp.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082E24]/85 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#C6973F] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B3B2E]">
                  {exp.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-4 text-[11px] text-[#E0B764]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {exp.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {exp.duration}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAF7F2]">
                  {exp.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#FAF7F2]/75">
                  {exp.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0B764]">
                  Explore Experience
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
