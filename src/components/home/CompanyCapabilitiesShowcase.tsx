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
  titleRegular: string;
  titleItalic: string;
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
      eyebrow: "Sri Lanka tours",
      titleRegular: "See the island",
      titleItalic: "properly",
      tagline:
        "Cultural kingdoms, emerald tea trails, Yala leopards, and coastal sanctuaries with a private local guide.",
      ctaLabel: "All Sri Lanka tours",
      href: "/sri-lanka-tours",
      image: "/images/sri-lanka-tea.jpg",
    },
    {
      id: "outbound",
      number: "02",
      eyebrow: "Trips abroad",
      titleRegular: "Go",
      titleItalic: "further",
      tagline:
        "Seamless holidays from Colombo to Japan, Singapore, Dubai, Maldives, Europe, Australia, Thailand, Malaysia & India.",
      ctaLabel: "All trips abroad",
      href: "/international-tours",
      image: "/images/intl-japan.jpg",
    },
    {
      id: "visas",
      number: "03",
      eyebrow: `Visa help for ${visaCountryCount} countries`,
      titleRegular: "Clear",
      titleItalic: "checklists",
      tagline:
        "Careful form checks, embassy links, and compliant documentation guidance across 4 global regions.",
      ctaLabel: "See all countries",
      href: "/visa-services",
      image: "/images/intl-europe.jpg",
    },
    {
      id: "flights-fleet",
      number: "04",
      eyebrow: "Flights and cars",
      titleRegular: "A comfortable",
      titleItalic: "ride",
      tagline:
        "Human international flight ticketing, curated hotels, and private chauffeur cars, SUVs & KDH vans.",
      ctaLabel: "Flights & vehicles",
      href: "/flights",
      image: "/images/vehicle-fleet.jpg",
    },
    {
      id: "domestic",
      number: "05",
      eyebrow: "Local tours",
      titleRegular: "Island",
      titleItalic: "breaks",
      tagline:
        "Family getaways, honeymoons, senior comfort journeys & corporate retreats across Sri Lanka.",
      ctaLabel: "Browse local tours",
      href: "/domestic-tours",
      image: "/images/sri-lanka-beach.jpg",
    },
    {
      id: "experiences",
      number: "06",
      eyebrow: "Local experiences",
      titleRegular: "Meet the real",
      titleItalic: "Sri Lanka",
      tagline:
        "Pick silver-tip Ceylon tea, cook clay-pot curries with village families, trek The Pekoe Trail & support rural craft.",
      ctaLabel: "All 12 experiences",
      href: "/experiences",
      image: "/images/exp-authentic.jpg",
    },
  ];
}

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

      const tl = gsap.timeline({
        defaults: { ease: "none" },
      });

      const holdPoints: number[] = [];
      let cursor = 0;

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

      holdPoints.push(cursor + 0.25);
      cursor += 0.55;

      for (let i = 0; i < n - 1; i++) {
        const tStart = cursor;
        const tPeak = tStart + 0.62;

        if (metas[i]) {
          tl.to(
            metas[i],
            { opacity: 0, y: 14, duration: 0.22, ease: "power2.in" },
            tStart
          );
        }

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

        if (bgs[i]) {
          tl.to(bgs[i], { opacity: 0, duration: 0.001 }, tPeak);
        }
        if (bgs[i + 1]) {
          tl.to(bgs[i + 1], { opacity: 1, duration: 0.001 }, tPeak);
        }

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

      tl.to({}, { duration: 0.35 }, cursor);
      const totalDuration = tl.duration();
      holdProgressPointsRef.current = holdPoints.map((pt) => pt / totalDuration);

      const st = getGsap().ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          setShowScrollHint(p < 0.035);

          const t = p * totalDuration;
          let idx = 0;
          let probe = 1.0;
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

  if (reducedMotion) {
    const current = slides[activeSlide] ?? slides[0];
    return (
      <section
        ref={outerRef}
        aria-label="elsewhere travel services showcase"
        className="relative flex min-h-[86svh] w-full flex-col justify-center overflow-hidden bg-[#0B3B2E] text-[#F7F5E9]"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={current.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B2E]/88 via-[#0B3B2E]/50 to-[#0B3B2E]/60" />
        </div>

        <div className="section-container relative z-10 flex flex-col items-center py-24 text-center">
          <p className="text-sm font-medium text-[#E3B85C]">
            {current.number} · {current.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.75rem,8vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F7F5E9]">
            {current.titleRegular}{" "}
            <em className="italic text-[#E3B85C]">{current.titleItalic}</em>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#F7F5E9]/90">
            {current.tagline}
          </p>
          <Link href={current.href} className="btn-special mt-7">
            {current.ctaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div
            role="tablist"
            aria-label="elsewhere services"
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
                  "min-h-10 rounded-full px-4 py-1.5 text-sm font-medium",
                  idx === activeSlide
                    ? "bg-[#F7F5E9] text-[#0B3B2E]"
                    : "border border-[#F7F5E9]/30 bg-[#0B3B2E]/60 text-[#F7F5E9]/85 hover:border-[#E3B85C]"
                )}
              >
                {s.eyebrow}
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
      aria-label="elsewhere travel services showcase"
      className="relative h-[740vh] w-full bg-[#0B3B2E]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0B3B2E]">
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
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B2E]/82 via-[#0B3B2E]/35 to-[#0B3B2E]/52" />
          </div>
        ))}

        {/* Cream (#F7F5E9) screen-fill veil synced to the zooming title peak */}
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#F7F5E9]"
        />

        <div className="relative z-20 flex h-full w-full items-center justify-center px-5 text-center sm:px-8">
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={`slide-${slide.id}`}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center px-5 pb-16 pt-20 text-center sm:px-8",
                  isActive ? "pointer-events-auto" : "pointer-events-none"
                )}
              >
                <h2
                  ref={(el) => {
                    titleRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="pointer-events-none max-w-6xl origin-center select-none font-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-normal leading-[0.96] tracking-[-0.02em] text-[#F7F5E9] drop-shadow-[0_14px_40px_rgba(11,59,46,0.55)] will-change-transform"
                >
                  {slide.titleRegular}{" "}
                  <em className="italic text-[#E3B85C]">{slide.titleItalic}</em>
                </h2>

                <div
                  ref={(el) => {
                    metaRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="mt-5 flex max-w-2xl flex-col items-center sm:mt-6"
                >
                  <p className="text-sm font-medium text-[#E3B85C] drop-shadow-[0_2px_10px_rgba(11,59,46,0.85)] sm:text-base">
                    {slide.eyebrow}
                  </p>
                  <p className="mt-2.5 max-w-xl text-[17px] leading-relaxed text-[#F7F5E9]/92 drop-shadow-[0_2px_12px_rgba(11,59,46,0.75)]">
                    {slide.tagline}
                  </p>
                  <Link
                    href={slide.href}
                    tabIndex={isActive ? 0 : -1}
                    className="btn-special mt-6 shadow-xl shadow-[#0B3B2E]/45"
                  >
                    {slide.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex items-end justify-between px-6 sm:bottom-8 sm:px-10">
          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border border-[#F7F5E9]/25 bg-[#0B3B2E]/65 px-4 py-1.5 text-xs font-medium text-[#F7F5E9]/90 backdrop-blur-xs transition-opacity duration-300",
              showScrollHint ? "opacity-100" : "opacity-0"
            )}
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#E3B85C]" aria-hidden="true" />
          </div>
        </div>

        <nav
          aria-label="Jump to elsewhere service"
          className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 sm:right-7 sm:flex"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={`dot-${slide.id}`}
                type="button"
                aria-label={`Jump to ${slide.eyebrow}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => jumpToSlide(idx)}
                className="group flex min-h-9 items-center justify-end gap-2.5 p-2"
              >
                <span
                  className={cn(
                    "rounded-full bg-[#0B3B2E]/85 px-2.5 py-0.5 text-xs font-medium text-[#F7F5E9] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100",
                    isActive && "text-[#E3B85C]"
                  )}
                >
                  {slide.eyebrow}
                </span>
                <span
                  className={cn(
                    "block rounded-full transition-[transform,background-color] duration-200",
                    isActive
                      ? "h-3 w-3 scale-110 bg-[#E3B85C] ring-2 ring-[#F7F5E9]/50"
                      : "h-2.5 w-2.5 bg-[#F7F5E9]/45 group-hover:bg-[#F7F5E9]"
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
