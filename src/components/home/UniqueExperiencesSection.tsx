import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";
import type { Experience } from "@/types/domain";

interface UniqueExperiencesSectionProps {
  experiences: Experience[];
  totalCount?: number;
}

export function UniqueExperiencesSection({
  experiences,
  totalCount,
}: UniqueExperiencesSectionProps) {
  const actionLabel =
    totalCount && totalCount > 0
      ? `All ${totalCount} Experiences`
      : "All Experiences";

  return (
    <section className="bg-[#0B3B2E] py-20 text-[#FAF7F2]">
      <div className="section-container">
        <SectionHeading
          eyebrow="Discover Sri Lanka Differently"
          title="Authentic Experiences Supporting Local Communities"
          subtitle="Go beyond standard sightseeing: peel true Ceylon cinnamon with village artisans, cook clay-pot curries over wood fire, trek The Pekoe Trail, and wake up in rural highland homestays."
          actionHref="/experiences"
          actionLabel={actionLabel}
          theme="dark"
        />

        {experiences.length === 0 ? (
          <p className="mt-10 text-sm text-[#FAF7F2]/80">
            Community experiences are currently being updated. Ask our desk for
            current local artisan schedules.
          </p>
        ) : (
          <StaggerGrid
            batch
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {experiences.slice(0, 6).map((exp) => (
              <Link
                key={exp.slug}
                href={`/experiences#${exp.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#FAF7F2]/15 bg-[#0F4939] transition-colors hover:border-[#E0B764]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#082E24]">
                  <Image
                    src={exp.image_url || "/images/exp-authentic.jpg"}
                    alt={`${exp.title} — ${exp.category} in ${exp.location}, Sri Lanka`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="hover-zoom-img object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082E24]/85 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#C6973F] px-3 py-1 text-xs font-semibold text-[#0B3B2E]">
                    {exp.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#E0B764]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      {exp.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAF7F2]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#FAF7F2]/80">
                    {exp.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-[#E0B764] underline-offset-4 group-hover:underline">
                    View experience
                  </span>
                </div>
              </Link>
            ))}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
