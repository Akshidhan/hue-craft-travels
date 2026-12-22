import Image from "next/image";
import Link from "next/link";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { siteConfig } from "@/i18n/en";

interface HeroSectionProps {
  visaCountryCount?: number;
}

export function HeroSection({ visaCountryCount = 22 }: HeroSectionProps) {
  return (
    <HeroChoreography>
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#0B3B2E]">
        {/* Full-bleed hero image (never opacity-hidden for LCP; subtle scroll depth only) */}
        <div data-hero-bg className="absolute inset-0">
          <Image
            src="/images/hero-sri-lanka.jpg"
            alt="Sigiriya Lion Rock Fortress rising from misty emerald Sri Lankan jungle at sunrise"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#082B21]/92 via-[#0B3B2E]/72 to-[#0B3B2E]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/80 via-transparent to-transparent" />

        <div className="section-container relative z-10 py-16 lg:py-22">
          <div className="max-w-3xl">
            <p data-hero-support className="text-sm font-medium text-[#E0B764]">
              Sri Lanka &amp; Outbound Travel Desk
            </p>

            <h1
              data-hero-lead
              className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl"
            >
              Discover More.
              <br />
              Travel Better.
              <br />
              Experience Differently.
            </h1>

            <p
              data-hero-support
              className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF7F2]/90 sm:text-lg"
            >
              {siteConfig.brandName} coordinates Sri Lanka inbound journeys,
              outbound holidays, {visaCountryCount}-country visa preparation,
              flights, stays, and chauffeur-driven vehicles from one Colombo
              desk.
            </p>

            <div
              data-hero-actions
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/customise-trip"
                className="press-feedback inline-flex min-h-12 items-center justify-center rounded-full bg-[#C6973F] px-7 py-3 text-sm font-bold text-[#0B3B2E] shadow-md hover:bg-[#d8aa50]"
              >
                Plan My Bespoke Trip
              </Link>
              <Link
                href="/sri-lanka-tours"
                className="press-feedback inline-flex min-h-12 items-center justify-center rounded-full border border-[#FAF7F2]/50 bg-[#082B21]/75 px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:border-[#E0B764] hover:bg-[#082B21]"
              >
                Explore Sri Lanka
              </Link>
              <Link
                href="/international-tours"
                className="press-feedback inline-flex min-h-12 items-center justify-center rounded-full border border-[#FAF7F2]/50 bg-[#082B21]/75 px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:border-[#E0B764] hover:bg-[#082B21]"
              >
                International Holidays
              </Link>
            </div>

            {/* Grounded Desk Facts */}
            <dl
              data-hero-actions
              className="mt-10 grid max-w-2xl grid-cols-2 gap-6 border-t border-[#FAF7F2]/25 pt-6 sm:grid-cols-4"
            >
              <div className="flex flex-col-reverse">
                <dt className="mt-0.5 text-xs text-[#FAF7F2]/85">
                  Visa Country Guides
                </dt>
                <dd className="tabular-nums font-display text-3xl font-semibold text-[#E0B764]">
                  {visaCountryCount}
                </dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="mt-0.5 text-xs text-[#FAF7F2]/85">
                  Sri Lanka Regions
                </dt>
                <dd className="tabular-nums font-display text-3xl font-semibold text-[#E0B764]">
                  12
                </dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="mt-0.5 text-xs text-[#FAF7F2]/85">
                  Dual-Currency Quotes
                </dt>
                <dd className="tabular-nums font-display text-3xl font-semibold text-[#E0B764]">
                  USD &amp; LKR
                </dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="mt-0.5 text-xs text-[#FAF7F2]/85">
                  Visa check to return flight
                </dt>
                <dd className="font-display text-3xl font-semibold text-[#E0B764]">
                  1 Desk
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </HeroChoreography>
  );
}
