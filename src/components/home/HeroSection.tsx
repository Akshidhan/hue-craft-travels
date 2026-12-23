import Image from "next/image";
import Link from "next/link";
import { DepthHeroChoreography } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  return (
    <DepthHeroChoreography>
      <section className="relative flex h-[100svh] min-h-[620px] max-h-[1000px] flex-col overflow-hidden bg-[#082B21] [--hero-display-size:clamp(1.9rem,min(8.8vw,10.5svh),7rem)]">
        {/* LAYER 0: Clean sunrise sky & misty Sri Lankan jungle background */}
        <div
          data-depth-bg
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div data-depth-bg-tilt className="relative h-full w-full scale-[1.04]">
            <Image
              src="/images/hero-sigiriya-bg.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Subtle atmospheric tint for display text legibility against the golden sunrise sky */}
        <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#082B21]/50 via-[#082B21]/14 to-[#082B21]/28" />

        {/* LAYER 1: Centered monumental Fraunces display headline cleanly below the 81px fixed navbar; never wraps */}
        <div className="section-container relative z-10 flex shrink-0 flex-col items-center pt-[calc(81px+clamp(1.5rem,5svh,3.5rem))] text-center">
          <div data-depth-text className="w-full">
            <h1
              data-depth-text-tilt
              className="mx-auto select-none font-display text-[length:var(--hero-display-size)] font-black leading-[0.96] tracking-[-0.035em] text-[#FAF7F2] drop-shadow-[0_10px_34px_rgba(8,43,33,0.48)]"
            >
              <span className="block whitespace-nowrap">Discover More.</span>
              <span className="block whitespace-nowrap text-[#FAF7F2]/95">
                Travel Better.
              </span>
              <span className="sr-only"> Experience Differently.</span>
            </h1>
          </div>
        </div>

        {/* LAYER 2: Summit-cropped Sigiriya cutout locked directly below Line 2 so only the bottom edge tucks behind the peak on every viewport */}
        <div
          data-depth-rock
          className="pointer-events-none relative z-20 -mb-[8%] mt-[calc(var(--hero-display-size)*-0.4)] min-h-0 w-full flex-1"
        >
          <div data-depth-rock-tilt className="relative h-full w-full">
            <Image
              src="/images/hero-sigiriya-rock.png"
              alt="Sigiriya Lion Rock Fortress rising above misty emerald Sri Lankan jungle at sunrise"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top drop-shadow-[0_18px_36px_rgba(8,43,33,0.48)]"
            />
          </div>
        </div>

        {/* Light lower mist gradient grounding the rock base behind the top CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[38%] bg-gradient-to-t from-[#082B21]/95 via-[#082B21]/60 to-transparent" />

        {/* LAYER 3: Clean, uncluttered top layer ABOVE Sigiriya — closing tagline line + single primary CTA */}
        <div className="section-container pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center pb-8 text-center sm:pb-10 lg:pb-12">
          <p
            aria-hidden="true"
            data-depth-cta
            className="font-display text-2xl font-bold tracking-tight text-[#E0B764] drop-shadow-[0_2px_14px_rgba(8,43,33,0.9)] sm:text-3xl lg:text-4xl"
          >
            Experience Differently.
          </p>

          <div data-depth-cta className="pointer-events-auto mt-4 sm:mt-5">
            <Link
              href="/customise-trip"
              className="press-feedback inline-flex min-h-12 items-center justify-center rounded-full bg-[#C6973F] px-8 py-3.5 text-sm font-bold text-[#0B3B2E] shadow-xl shadow-[#082B21]/50 hover:bg-[#d8aa50]"
            >
              Plan My Bespoke Trip
            </Link>
          </div>
        </div>
      </section>
    </DepthHeroChoreography>
  );
}
