import { StaggerGrid } from "@/components/motion/MotionPrimitives";

interface DeskMetricsStripProps {
  visaCountryCount?: number;
}

export function DeskMetricsStrip({
  visaCountryCount = 22,
}: DeskMetricsStripProps) {
  return (
    <section
      aria-label="Hue Craft travel desk overview"
      className="border-y border-[#C6973F]/25 bg-[#0B3B2E] py-10 text-[#FAF7F2] sm:py-12"
    >
      <div className="section-container">
        <StaggerGrid className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <dl className="flex flex-col-reverse items-center text-center">
            <dt className="mt-1 text-xs text-[#FAF7F2]/80 sm:text-sm">
              Visa Country Guides
            </dt>
            <dd className="tabular-nums font-display text-3xl font-bold text-[#E0B764] sm:text-4xl">
              {visaCountryCount}
            </dd>
          </dl>

          <dl className="flex flex-col-reverse items-center text-center">
            <dt className="mt-1 text-xs text-[#FAF7F2]/80 sm:text-sm">
              Sri Lanka Regions
            </dt>
            <dd className="tabular-nums font-display text-3xl font-bold text-[#E0B764] sm:text-4xl">
              12
            </dd>
          </dl>

          <dl className="flex flex-col-reverse items-center text-center">
            <dt className="mt-1 text-xs text-[#FAF7F2]/80 sm:text-sm">
              Dual-Currency Quotes
            </dt>
            <dd className="tabular-nums font-display text-3xl font-bold text-[#E0B764] sm:text-4xl">
              USD &amp; LKR
            </dd>
          </dl>

          <dl className="flex flex-col-reverse items-center text-center">
            <dt className="mt-1 text-xs text-[#FAF7F2]/80 sm:text-sm">
              Visa check to return flight
            </dt>
            <dd className="font-display text-3xl font-bold text-[#E0B764] sm:text-4xl">
              1 Desk
            </dd>
          </dl>
        </StaggerGrid>
      </div>
    </section>
  );
}
