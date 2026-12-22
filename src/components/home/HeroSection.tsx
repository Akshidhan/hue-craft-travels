import Image from "next/image";
import Link from "next/link";
import { DepthHeroChoreography } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  return (
    <DepthHeroChoreography>
      <section className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-[#082B21] lg:min-h-[88vh]">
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

        {/* LAYER 1: Centered monumental Fraunces display headline BEHIND Sigiriya, both lines clearly readable */}
        <div className="section-container relative z-10 flex flex-col items-center pt-12 text-center sm:pt-14 lg:pt-16 xl:pt-20">
          <div data-depth-text className="w-full">
            <h1
              data-depth-text-tilt
              className="mx-auto max-w-6xl select-none font-display text-[clamp(2.75rem,8.4vw,7.4rem)] font-black leading-[0.94] tracking-[-0.035em] text-[#FAF7F2] drop-shadow-[0_10px_34px_rgba(8,43,33,0.48)]"
            >
              <span className="block">Discover More.</span>
              <span className="block text-[#FAF7F2]/95">Travel Better.</span>
              <span className="sr-only"> Experience Differently.</span>
            </h1>
          </div>
        </div>

        {/* LAYER 2: Isolated Sigiriya Lion Rock popping forward — object-top keeps summit pinned cleanly at the lower edge of Line 2 */}
        <div
          data-depth-rock
          className="pointer-events-none absolute inset-x-0 -bottom-[6%] z-20 h-[76%] sm:h-[80%] lg:h-[82%]"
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
        <div className="section-container relative z-30 mt-auto flex flex-col items-center pb-10 pt-24 text-center sm:pb-12 lg:pb-14">
          <p
            aria-hidden="true"
            data-depth-cta
            className="font-display text-2xl font-bold tracking-tight text-[#E0B764] drop-shadow-[0_2px_14px_rgba(8,43,33,0.9)] sm:text-3xl lg:text-4xl"
          >
            Experience Differently.
          </p>

          <div data-depth-cta className="mt-5">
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
