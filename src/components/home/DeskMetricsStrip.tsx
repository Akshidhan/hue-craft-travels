import Link from "next/link";
import { StaggerGrid } from "@/components/motion/MotionPrimitives";

interface DeskMetricsStripProps {
  visaCountryCount?: number;
}

export function DeskMetricsStrip({
  visaCountryCount = 22,
}: DeskMetricsStripProps) {
  const pillars = [
    {
      title: "Sri Lanka tours",
      description: "Hills, beaches, culture and wildlife",
      href: "/sri-lanka-tours",
    },
    {
      title: "Trips abroad",
      description: "Japan, Singapore, Dubai and more",
      href: "/international-tours",
    },
    {
      title: "Visa help",
      description: `Guidance for ${visaCountryCount} countries`,
      href: "/visa-services",
    },
    {
      title: "Flights and cars",
      description: "Tickets, transfers and drivers",
      href: "/flights",
    },
  ];

  return (
    <section
      aria-label="elsewhere travel services overview"
      className="border-y border-sage-border bg-sage py-12 sm:py-14"
    >
      <div className="section-container">
        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="hover-card-subtle group rounded-2xl border border-forest/10 bg-cream/70 p-6 transition-colors hover:border-forest/35 hover:bg-white"
            >
              <h2 className="font-sans text-card font-bold leading-snug text-forest">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-body-sm leading-relaxed text-ink/80">
                {pillar.description}
              </p>
            </Link>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
