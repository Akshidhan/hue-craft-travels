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
        "Careful form checks, official embassy links, and compliant documentation guidance across 4 global regions.",
      ctaLabel: "See all countries",
      href: "/visa-services",
      image: "/images/intl-europe.jpg",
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

    // Immediately honor prefers-reduced-motion before building any scroll timeline
    if (window.matchMedia(MOTION_MEDIA.reduced).matches) {
      setReducedMotion(true);
      setShowScrollHint(false);
      return;
    }

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      setReducedMotion(false);

      const n = slides.length;
      const bgs = bgRefs.current;
      const titles = titleRefs.current;
      const metas = metaRefs.current;
      const veil = veilRef.current;

      // Slide 0 words and button appear IMMEDIATELY with the first photo (no blank wait!)
      bgs.forEach((bg, idx) => {
        if (bg) gsap.set(bg, { opacity: idx === 0 ? 1 : 0, scale: 1.02 });
      });
      titles.forEach((title, idx) => {
        if (title) {
          gsap.set(title, {
            opacity: idx === 0 ? 1 : 0,
            scale: idx === 0 ? 1 : 0.94,
            y: idx === 0 ? 0 : 12,
          });
        }
      });
      metas.forEach((meta, idx) => {
        if (meta) {
          gsap.set(meta, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 12,
          });
        }
      });
      if (veil) gsap.set(veil, { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      const holdPoints: number[] = [0.05];
      let cursor = 0.55; // Hold slide 0 cleanly right away

      for (let i = 0; i < n - 1; i++) {
        const tStart = cursor;
        const tPeak = tStart + 0.34; // Snappy, decisive transition — never lingers half-faded

        if (metas[i]) {
          tl.to(
            metas[i],
            { opacity: 0, y: 8, duration: 0.14, ease: "power2.in" },
            tStart
          );
        }
        if (titles[i]) {
          tl.to(
            titles[i],
            { scale: 11, duration: 0.34, ease: "power2.in" },
            tStart
          );
        }
        if (veil) {
          tl.to(
            veil,
            { opacity: 1, duration: 0.2, ease: "power2.in" },
            tStart + 0.14
          );
        }

        if (bgs[i]) tl.to(bgs[i], { opacity: 0, duration: 0.001 }, tPeak);
        if (bgs[i + 1]) tl.to(bgs[i + 1], { opacity: 1, duration: 0.001 }, tPeak);

        if (titles[i]) {
          tl.to(
            titles[i],
            { scale: 18, opacity: 0, duration: 0.16, ease: "power2.out" },
            tPeak
          );
        }
        if (veil) {
          tl.to(
            veil,
            { opacity: 0, duration: 0.2, ease: "power2.out" },
            tPeak + 0.01
          );
        }

        // Next title & button snap in quickly and completely
        if (titles[i + 1]) {
          tl.fromTo(
            titles[i + 1],
            { opacity: 0, scale: 0.94, y: 12 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.22,
              ease: MOTION_EASE.out,
            },
            tPeak + 0.06
          );
        }
        if (metas[i + 1]) {
          tl.fromTo(
            metas[i + 1],
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.2, ease: MOTION_EASE.out },
            tPeak + 0.1
          );
        }

        cursor = tPeak + 0.3;
        holdPoints.push(cursor + 0.18);
        cursor += 0.55;
      }

      tl.to({}, { duration: 0.25 }, cursor);
      const totalDuration = tl.duration();
      holdProgressPointsRef.current = holdPoints.map((pt) => pt / totalDuration);

      const st = getGsap().ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        animation: tl,
        onUpdate: (self) => {
          const p = self.progress;
          setShowScrollHint(p < 0.08);

          const t = p * totalDuration;
          let idx = 0;
          let probe = 0.55;
          for (let i = 0; i < n - 1; i++) {
            const peak = probe + 0.34;
            if (t >= peak) idx = i + 1;
            probe = peak + 0.3 + 0.55;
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

  // Still-photo static 3-card layout when the user turns on Reduce Motion
  if (reducedMotion) {
    return (
      <section
        ref={outerRef}
        aria-label="elsewhere core travel services"
        className="bg-[#0B3B2E] py-16 text-[#F7F5E9] lg:py-20"
      >
        <div className="section-container grid gap-6 md:grid-cols-3">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#F7F5E9]/15 bg-[#072B21]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={slide.image}
                  alt={slide.eyebrow}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[#E3B85C]">
                  {slide.number} · {slide.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal leading-tight text-[#F7F5E9]">
                  {slide.titleRegular}{" "}
                  <em className="italic text-[#E3B85C]">{slide.titleItalic}</em>
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#F7F5E9]/85">
                  {slide.tagline}
                </p>
                <div className="mt-auto pt-5">
                  <Link href={slide.href} className="btn-special !px-5 !py-2.5 text-sm">
                    {slide.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outerRef}
      aria-label="elsewhere travel services showcase"
      className="relative h-[300vh] w-full bg-[#0B3B2E]"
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

        {/* Cream (#F7F5E9) transition veil */}
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#F7F5E9]"
        />

        <div className="relative z-20 flex h-full w-full items-center justify-center px-6 text-center sm:px-10">
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={`slide-${slide.id}`}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center px-6 pb-16 pt-20 text-center sm:px-10",
                  isActive ? "pointer-events-auto" : "pointer-events-none"
                )}
              >
                <h2
                  ref={(el) => {
                    titleRefs.current[idx] = el;
                  }}
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                  className="pointer-events-none max-w-4xl origin-center select-none font-display text-[clamp(2.35rem,6.2vw,5.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F7F5E9] drop-shadow-[0_14px_40px_rgba(11,59,46,0.55)] will-change-transform"
                >
                  {slide.titleRegular}{" "}
                  <em className="italic text-[#E3B85C]">{slide.titleItalic}</em>
                </h2>

                <div
                  ref={(el) => {
                    metaRefs.current[idx] = el;
                  }}
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                  className="mt-4 flex max-w-xl flex-col items-center sm:mt-5"
                >
                  <p className="text-sm font-medium text-[#E3B85C] drop-shadow-[0_2px_10px_rgba(11,59,46,0.85)] sm:text-base">
                    {slide.eyebrow}
                  </p>
                  <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-[#F7F5E9]/92 drop-shadow-[0_2px_12px_rgba(11,59,46,0.75)] sm:text-[17px]">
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
              "inline-flex items-center gap-1.5 rounded-full border border-[#F7F5E9]/25 bg-[#0B3B2E]/65 px-4 py-1.5 text-xs font-medium text-[#F7F5E9]/90 backdrop-blur-xs transition-opacity duration-200",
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
