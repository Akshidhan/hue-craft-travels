import Image from "next/image";
import Link from "next/link";
import { DepthHeroChoreography } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  return (
    <DepthHeroChoreography>
      <section className="relative flex h-[100svh] min-h-[620px] max-h-[1000px] flex-col overflow-hidden bg-[#0B3B2E] [--hero-display-size:clamp(2.85rem,min(9.6vw,11.5svh),6.75rem)]">
        {/* MOBILE HERO: Sharp portrait photograph made specifically for vertical phone screens */}
        <div className="pointer-events-none absolute inset-0 z-0 sm:hidden">
          <Image
            src="/images/real/nine-arch-mobile.jpg"
            alt="Nine Arch Bridge in Ella surrounded by green Sri Lankan tea hills"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3B2E]/78 via-[#0B3B2E]/25 to-[#0B3B2E]/92" />
        </div>

        {/* DESKTOP / TABLET LAYER 0: Clean golden sunrise sky & misty Ella highland ridges */}
        <div
          data-depth-bg
          className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
        >
          <div data-depth-bg-tilt className="relative h-full w-full scale-[1.04]">
            <Image
              src="/images/hero-nine-arch-bg.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Atmospheric Forest green tint for Instrument Serif legibility on desktop/tablet */}
        <div className="pointer-events-none absolute inset-0 z-[5] hidden bg-gradient-to-b from-[#0B3B2E]/65 via-[#0B3B2E]/22 to-[#0B3B2E]/40 sm:block" />

        {/* LAYER 1: Centered Instrument Serif Regular display headline with signature Sun gold italic word */}
        <div className="section-container relative z-10 flex shrink-0 flex-col items-center pt-[calc(81px+clamp(1.75rem,5svh,3.25rem))] text-center">
          <div data-depth-text className="w-full">
            <h1
              data-depth-text-tilt
              className="mx-auto select-none font-display text-[length:var(--hero-display-size)] font-normal leading-[0.96] tracking-[-0.02em] text-[#F7F5E9] drop-shadow-[0_10px_34px_rgba(11,59,46,0.55)]"
            >
              <span className="block whitespace-nowrap">There&apos;s more</span>
              <span className="block whitespace-nowrap italic text-[#E3B85C]">
                out there.
              </span>
            </h1>
          </div>
        </div>

        {/* DESKTOP / TABLET LAYER 2: Crest-cropped Nine Arch Bridge & blue highland train cutout locked just below Line 2 */}
        <div
          data-depth-rock
          className="pointer-events-none relative z-20 -mb-[8%] mt-[calc(var(--hero-display-size)*-0.32)] hidden min-h-0 w-full flex-1 sm:block"
        >
          <div data-depth-rock-tilt className="relative h-full w-full">
            <Image
              src="/images/hero-nine-arch-bridge.png"
              alt="Nine Arch Bridge in Ella with a classic blue Sri Lankan highland train crossing above misty emerald tea hills at sunrise"
              fill
              preload
              sizes="100vw"
              className="object-cover object-top drop-shadow-[0_18px_36px_rgba(11,59,46,0.5)]"
            />
          </div>
        </div>

        {/* Forest green grounding scrim behind lower copy & primary Gold CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] hidden h-[42%] bg-gradient-to-t from-[#0B3B2E] via-[#0B3B2E]/72 to-transparent sm:block" />

        {/* LAYER 3: Uncluttered top layer ABOVE the bridge — clear positioning line + Gold special CTA */}
        <div className="section-container pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center pb-8 text-center sm:pb-10 lg:pb-12">
          <p
            data-depth-cta
            className="max-w-xl font-sans text-[17px] leading-relaxed text-[#F7F5E9] drop-shadow-[0_2px_12px_rgba(11,59,46,0.85)] sm:text-[19px]"
          >
            Private tours across Sri Lanka, and holidays around the world.
          </p>

          <div data-depth-cta className="pointer-events-auto mt-5">
            <Link
              href="/customise-trip"
              className="btn-special shadow-xl shadow-[#0B3B2E]/45"
            >
              Plan my trip
            </Link>
          </div>
        </div>
      </section>
    </DepthHeroChoreography>
  );
}
