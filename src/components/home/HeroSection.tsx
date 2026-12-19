import Link from "next/link";
import { ArrowRight, Compass, Globe2, Palmtree, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/i18n/en";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#0B3B2E]">
      {/* Full-bleed hero image */}
      <img
        src="/images/hero-sri-lanka.jpg"
        alt="Sigiriya Lion Rock Fortress rising from misty emerald Sri Lankan jungle at sunrise"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#082B21]/92 via-[#0B3B2E]/70 to-[#0B3B2E]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/80 via-transparent to-transparent" />

      <div className="section-container relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C6973F]/45 bg-[#082B21]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F] backdrop-blur-sm">
            <Compass className="h-3.5 w-3.5" />
            Sri Lanka &amp; International Travel Platform
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
            Discover More.
            <br />
            Travel Better.
            <br />
            <span className="text-[#E0B764]">Experience Differently.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
            {siteConfig.brandName} is your single trusted partner in Sri Lanka —
            crafting bespoke Sri Lanka inbound journeys, international holiday
            packages, visa documentation support, global flights, hotels, and
            chauffeur-driven fleet services under one roof.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/customise-trip"
              className="inline-flex items-center gap-2 rounded-full bg-[#C6973F] px-7 py-3.5 text-sm font-bold text-[#0B3B2E] shadow-lg transition hover:bg-[#d8aa50]"
            >
              Plan My Bespoke Trip
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sri-lanka-tours"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-xs transition hover:bg-white/20"
            >
              <Palmtree className="h-4 w-4 text-[#E0B764]" />
              Explore Sri Lanka
            </Link>
            <Link
              href="/international-tours"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-xs transition hover:bg-white/20"
            >
              <Globe2 className="h-4 w-4 text-[#E0B764]" />
              International Holidays
            </Link>
          </div>

          {/* Refined Trust Metrics */}
          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 border-t border-[#FAF7F2]/20 pt-7 sm:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-semibold text-[#E0B764]">
                22+
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/75">
                Visa Country Guides
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#E0B764]">
                12
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/75">
                Sri Lanka Regions
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-[#E0B764]">
                100%
              </p>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/75">
                Tailor-Made Options
              </p>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#E0B764]" />
              <p className="text-xs leading-snug text-[#FAF7F2]/80">
                One dedicated Sri Lankan team from visa to return flight
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
