"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { getGsap, MOTION_EASE, MOTION_MEDIA } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils";

interface CapabilitySlide {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  tagline: string;
  ctaLabel: string;
  href: string;
  image: string;
}

interface CompanyCapabilitiesShowcaseProps {
  visaCountryCount?: number;
}

function buildSlides(visaCountryCount: number): CapabilitySlide[] {
  return [
    {
      id: "inbound",
      number: "01",
      eyebrow: "Sri Lanka Inbound Journeys",
      title: "Sri Lanka",
      tagline:
        "Cultural kingdoms, emerald Ceylon tea trails, Yala leopard safaris & private coastal villas with dedicated chauffeur-guides.",
      ctaLabel: "Explore Sri Lanka Tours",
      href: "/sri-lanka-tours",
      image: "/images/sri-lanka-tea.jpg",
    },
    {
      id: "outbound",
      number: "02",
      eyebrow: "International Outbound Holidays",
      title: "Global Tours",
      tagline:
        "Seamless holidays from Colombo to Japan, Europe, Australia, Dubai, Maldives, Singapore, Malaysia, Thailand & India.",
      ctaLabel: "Explore International Tours",
      href: "/international-tours",
      image: "/images/intl-japan.jpg",
    },
    {
      id: "visas",
      number: "03",
      eyebrow: `${visaCountryCount}-Country Visa Assistance`,
      title: "Visa Desk",
      tagline:
        "Official embassy checklists, pre-submission document audits & compliant application guidance across 4 global regions.",
      ctaLabel: "Open Visa Desk",
      href: "/visa-services",
      image: "/images/intl-europe.jpg",
    },
    {
      id: "flights-fleet",
      number: "04",
      eyebrow: "Ticketing, Stays & Private Fleet",
      title: "Flights & Fleet",
      tagline:
        "Human international flight ticketing, curated hotels & villas, and supplier-confirmed chauffeur cars, SUVs & KDH vans.",
      ctaLabel: "Flights, Hotels & Fleet",
      href: "/flights",
      image: "/images/vehicle-fleet.jpg",
    },
    {
      id: "domestic",
      number: "05",
      eyebrow: "Domestic Island Breaks in LKR",
      title: "Island Breaks",
      tagline:
        "Family getaways, honeymoons, senior comfort journeys & corporate retreats across Sri Lanka priced transparently in LKR.",
      ctaLabel: "Browse Domestic Tours",
      href: "/domestic-tours",
      image: "/images/sri-lanka-beach.jpg",
    },
    {
      id: "experiences",
      number: "06",
      eyebrow: "Discover Sri Lanka Differently",
      title: "Local Soul",
      tagline:
        "Peel true Ceylon cinnamon with artisans, cook wood-fired clay-pot curries, trek The Pekoe Trail & stay in rural homestays.",
      ctaLabel: "Discover Experiences",
      href: "/experiences",
      image: "/images/exp-authentic.jpg",
    },
  ];
}

/**
 * Full-Screen Scroll-Through Portal Showcase (right after Hero):
 * - Zero section heading/subtitle chrome — pure 100svh edge-to-edge cinema canvas.
 * - First background photo is visible cleanly as the section enters the viewport,
 *   with zero text until the section locks to the full screen (`start: "top top"`).
 * - While scrolling, each slide's warm ivory (#FAF7F2) monumental title & CTA
 *   appear, then the headline zooms toward the viewer until warm ivory fills the
 *   entire screen. At peak full-screen ivory coverage, the background image cuts
 *   instantly to the next service behind the text, then the zoomed text dissolves
 *   as the next service's headline & CTA fade smoothly into view.
 */
export function CompanyCapabilitiesShowcase({
  visaCountryCount = 22,
}: CompanyCapabilitiesShowcaseProps) {
  const slides = buildSlides(visaCountryCount);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const outerRef = useRef<HTMLElement>(null);
  const bgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const titleRefs = useRef<Array<HTMLHeadingElement | null>>([]);
  const metaRefs = useRef<Array<HTMLDivElement | null>>([]);
  const veilRef = useRef<HTMLDivElement>(null);
  const holdProgressPointsRef = useRef<number[]>([]);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      setReducedMotion(false);

      const n = slides.length;
      const bgs = bgRefs.current;
      const titles = titleRefs.current;
      const metas = metaRefs.current;
      const veil = veilRef.current;

      // Initial state before the section hits top-of-viewport:
      // Slide 0 background is already visible cleanly; all text, CTAs & veil hidden.
      bgs.forEach((bg, idx) => {
        if (bg) gsap.set(bg, { opacity: idx === 0 ? 1 : 0, scale: 1.03 });
      });
      titles.forEach((title) => {
        if (title) gsap.set(title, { opacity: 0, scale: 0.9, y: 18 });
      });
      metas.forEach((meta) => {
        if (meta) gsap.set(meta, { opacity: 0, y: 18 });
      });
      if (veil) gsap.set(veil, { opacity: 0 });

      // Build one scrubbed master timeline spanning all 6 full-screen chapters
      const tl = gsap.timeline({
        defaults: { ease: "none" },
      });

      const holdPoints: number[] = [];
      let cursor = 0;

      // Slide 0: Text + CTA enter only AFTER section fills the entire viewport
      tl.fromTo(
        titles[0],
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: MOTION_EASE.out },
        cursor
      );
      tl.fromTo(
        metas[0],
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, ease: MOTION_EASE.out },
        cursor + 0.08
      );
      cursor += 0.45;

      // Reading hold on Slide 0
      holdPoints.push(cursor + 0.25);
      cursor += 0.55;

      // Transitions: Slide i -> Slide i + 1
      for (let i = 0; i < n - 1; i++) {
        const tStart = cursor;
        const tPeak = tStart + 0.62;

        // 1. Fade out Slide i tagline + CTA before title zooms
        if (metas[i]) {
          tl.to(
            metas[i],
            { opacity: 0, y: 14, duration: 0.22, ease: "power2.in" },
            tStart
          );
        }

        // 2. Zoom Slide i monumental ivory title smoothly until it fills the viewport
        if (titles[i]) {
          tl.to(
            titles[i],
            {
              scale: 15,
              duration: 0.62,
              ease: "power2.in",
            },
            tStart
          );
        }

        // 3. Synchronized Warm Ivory (#FAF7F2) screen-fill veil swells to 100% solid coverage at exact peak
        if (veil) {
          tl.to(
            veil,
            {
              opacity: 1,
              duration: 0.34,
              ease: "power2.in",
            },
            tStart + 0.28
          );
        }

        // 4. PEAK FRAME (screen 100% blocked by zoomed warm ivory): INSTANT background image cut!
        if (bgs[i]) {
          tl.to(bgs[i], { opacity: 0, duration: 0.001 }, tPeak);
        }
        if (bgs[i + 1]) {
          tl.to(bgs[i + 1], { opacity: 1, duration: 0.001 }, tPeak);
        }

        // 5. Zoomed text pushes past the camera & vanishes while ivory veil dissolves cleanly
        if (titles[i]) {
          tl.to(
            titles[i],
            {
              scale: 24,
              opacity: 0,
              duration: 0.34,
              ease: "power2.out",
            },
            tPeak
          );
        }
        if (veil) {
          tl.to(
            veil,
            {
              opacity: 0,
              duration: 0.38,
              ease: "power2.out",
            },
            tPeak + 0.02
          );
        }

        // 6. Slide i + 1 headline & CTA fade cleanly into focus over the newly swapped background
        if (titles[i + 1]) {
          tl.fromTo(
            titles[i + 1],
            { opacity: 0, scale: 0.88, y: 18 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.45,
              ease: MOTION_EASE.out,
            },
            tPeak + 0.16
          );
        }
        if (metas[i + 1]) {
          tl.fromTo(
            metas[i + 1],
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.4, ease: MOTION_EASE.out },
            tPeak + 0.24
          );
        }

        cursor = tPeak + 0.62;
        holdPoints.push(cursor + 0.22);
        cursor += 0.55;
      }

      // Final gentle breathing hold on last slide before unsticking
      tl.to({}, { duration: 0.35 }, cursor);
      const totalDuration = tl.duration();
      holdProgressPointsRef.current = holdPoints.map((pt) => pt / totalDuration);

      // Attach scrubbed ScrollTrigger starting the exact pixel the section fills the whole viewport
      const st = getGsap().ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          setShowScrollHint(p < 0.035);

          // Determine which slide's CTA should be active/clickable at current progress
          const t = p * totalDuration;
          // Each transition swaps background at exact tPeak; mirror active index to the visible slide
          let idx = 0;
          let probe = 1.0; // end of slide 0 hold
          for (let i = 0; i < n - 1; i++) {
            const peak = probe + 0.62;
            if (t >= peak) {
              idx = i + 1;
            }
            probe = peak + 0.62 + 0.55;
          }
          setActiveSlide((prev) => (prev === idx ? prev : idx));
        },
      });

      return () => {
        st.kill();
        tl.kill();
      };
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      setReducedMotion(true);
      setShowScrollHint(false);
    });

    return () => {
      mm.revert();
    };
  }, [slides.length]);

  function jumpToSlide(idx: number) {
    if (reducedMotion) {
      setActiveSlide(idx);
      return;
    }
    const outer = outerRef.current;
    if (!outer) return;
    const progress = holdProgressPointsRef.current[idx] ?? idx / slides.length;
    const maxScroll = outer.offsetHeight - window.innerHeight;
    const top =
      outer.getBoundingClientRect().top + window.scrollY + progress * maxScroll;
    window.scrollTo({ top, behavior: "smooth" });
  }

  // Accessible reduced-motion fallback: full-screen instant switcher without scroll zoom
  if (reducedMotion) {
    const current = slides[activeSlide] ?? slides[0];
    return (
      <section
        ref={outerRef}
        aria-label="Hue Craft travel services showcase"
        className="relative flex min-h-[86svh] w-full flex-col justify-center overflow-hidden bg-[#082B21] text-[#FAF7F2]"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={current.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/85 via-[#082B21]/45 to-[#082B21]/55" />
        </div>

        <div className="section-container relative z-10 flex flex-col items-center py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E0B764]">
            {current.number} · {current.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.75rem,8vw,6.8rem)] font-black leading-[0.95] tracking-[-0.03em] text-[#FAF7F2]">
            {current.title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base">
            {current.tagline}
          </p>
          <Link
            href={current.href}
            className="press-feedback mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C6973F] px-7 py-3 text-sm font-bold text-[#0B3B2E] hover:bg-[#d8aa50]"
          >
            {current.ctaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div
            role="tablist"
            aria-label="Hue Craft services"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                onClick={() => setActiveSlide(idx)}
                className={cn(
                  "min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold",
                  idx === activeSlide
                    ? "bg-[#FAF7F2] text-[#0B3B2E]"
                    : "border border-[#FAF7F2]/30 bg-[#082B21]/55 text-[#FAF7F2]/85 hover:border-[#E0B764]"
                )}
              >
                {s.number} · {s.title}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outerRef}
      aria-label="Hue Craft travel services showcase"
      className="relative h-[740vh] w-full bg-[#082B21]"
    >
      {/* Full-Screen 100svh Sticky Viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#082B21]">
        {/* LAYER 0: Full-bleed background photos (Slide 0 visible cleanly from first approach) */}
        {slides.map((slide, idx) => (
          <div
            key={`bg-${slide.id}`}
            ref={(el) => {
              bgRefs.current[idx] = el;
            }}
            style={{ opacity: idx === 0 ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 z-0"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082B21]/80 via-[#082B21]/30 to-[#082B21]/48" />
          </div>
        ))}

        {/* LAYER 1: Warm Ivory (#FAF7F2) screen-fill veil synced to the zooming title peak */}
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#FAF7F2]"
        />

        {/* LAYER 2: Centered Giant Zooming Titles & Actionable CTAs */}
        <div className="relative z-20 flex h-full w-full items-center justify-center px-5 text-center sm:px-8">
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={`slide-${slide.id}`}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-8",
                  isActive ? "pointer-events-auto" : "pointer-events-none"
                )}
              >
                {/* Monumental Zoom-Through Display Title */}
                <h2
                  ref={(el) => {
                    titleRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="pointer-events-none max-w-6xl origin-center select-none font-display text-[clamp(2.85rem,9.6vw,8.25rem)] font-black leading-[0.94] tracking-[-0.035em] text-[#FAF7F2] drop-shadow-[0_14px_40px_rgba(8,43,33,0.52)] will-change-transform"
                >
                  {slide.title}
                </h2>

                {/* Supporting Eyebrow, Tagline & Interactive CTA */}
                <div
                  ref={(el) => {
                    metaRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="mt-5 flex max-w-2xl flex-col items-center sm:mt-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E0B764] drop-shadow-[0_2px_10px_rgba(8,43,33,0.85)] sm:text-sm">
                    {slide.eyebrow}
                  </p>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/92 drop-shadow-[0_2px_12px_rgba(8,43,33,0.75)] sm:text-base">
                    {slide.tagline}
                  </p>
                  <Link
                    href={slide.href}
                    tabIndex={isActive ? 0 : -1}
                    className="press-feedback mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C6973F] px-7 py-3 text-sm font-bold text-[#0B3B2E] shadow-xl shadow-[#082B21]/45 hover:bg-[#d8aa50]"
                  >
                    {slide.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* LAYER 3: Unobtrusive Progress Counter & Side Chapter Jump Dots */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex items-end justify-between px-6 sm:bottom-8 sm:px-10">
          <span className="tabular-nums rounded-full border border-[#FAF7F2]/20 bg-[#082B21]/60 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#FAF7F2]/90 backdrop-blur-xs">
            0{activeSlide + 1} / 0{slides.length}
          </span>

          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/20 bg-[#082B21]/60 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2]/85 backdrop-blur-xs transition-opacity duration-300",
              showScrollHint ? "opacity-100" : "opacity-0"
            )}
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#E0B764]" aria-hidden="true" />
          </div>
        </div>

        {/* Right Edge Chapter Dots (clickable shortcut to any service) */}
        <nav
          aria-label="Jump to Hue Craft service"
          className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 sm:right-7 sm:flex"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={`dot-${slide.id}`}
                type="button"
                aria-label={`Jump to ${slide.title}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => jumpToSlide(idx)}
                className="group flex items-center justify-end gap-2.5 p-1"
              >
                <span
                  className={cn(
                    "rounded-full bg-[#082B21]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#FAF7F2] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100",
                    isActive && "text-[#E0B764]"
                  )}
                >
                  {slide.title}
                </span>
                <span
                  className={cn(
                    "block rounded-full transition-[transform,background-color] duration-200",
                    isActive
                      ? "h-3 w-3 scale-110 bg-[#E0B764] ring-2 ring-[#FAF7F2]/50"
                      : "h-2.5 w-2.5 bg-[#FAF7F2]/45 group-hover:bg-[#FAF7F2]"
                  )}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
