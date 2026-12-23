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
      className="border-y border-[#C9D6CE] bg-[#DCE6DF] py-12 sm:py-14"
    >
      <div className="section-container">
        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="hover-card-subtle group rounded-2xl border border-[#0B3B2E]/10 bg-[#F7F5E9]/70 p-6 transition-colors hover:border-[#0B3B2E]/35 hover:bg-white"
            >
              <h2 className="font-sans text-[22px] font-bold leading-snug text-[#0B3B2E]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#14231C]/80">
                {pillar.description}
              </p>
            </Link>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
