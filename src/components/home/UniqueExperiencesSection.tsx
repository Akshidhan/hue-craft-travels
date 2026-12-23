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
      ? `All ${totalCount} experiences`
      : "All experiences";

  return (
    <section className="bg-[#0B3B2E] py-20 text-[#F7F5E9] lg:py-24">
      <div className="section-container">
        <SectionHeading
          title={
            <>
              Meet the <em className="italic text-[#E3B85C]">real</em> Sri Lanka
            </>
          }
          subtitle="Small, local experiences that support village families."
          actionHref="/experiences"
          actionLabel={actionLabel}
          theme="dark"
        />

        {experiences.length === 0 ? (
          <p className="mt-10 text-[15px] text-[#F7F5E9]/80">
            Community experiences are currently being updated. Ask our desk for
            current local artisan schedules.
          </p>
        ) : (
          <StaggerGrid
            batch
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {experiences.slice(0, 6).map((exp) => (
              <Link
                key={exp.slug}
                href={`/experiences#${exp.slug}`}
                className="hover-card-subtle group overflow-hidden rounded-2xl border border-[#F7F5E9]/15 bg-[#072B21] transition-colors hover:border-[#E3B85C]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#072B21]">
                  <Image
                    src={exp.image_url || "/images/exp-authentic.jpg"}
                    alt={`${exp.title} — ${exp.category} in ${exp.location}, Sri Lanka`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="hover-zoom-img object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072B21]/85 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#C6923C] px-3 py-1 text-xs font-semibold text-[#14231C]">
                    {exp.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-4 text-[14px] text-[#E3B85C]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      {exp.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-[22px] font-bold leading-snug text-[#F7F5E9]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#F7F5E9]/80">
                    {exp.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center text-[14px] font-semibold text-[#E3B85C] underline-offset-4 group-hover:underline">
                    See the experience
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
