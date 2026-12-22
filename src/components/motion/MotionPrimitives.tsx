"use client";

import { useEffect, useRef } from "react";
import { getGsap, MOTION_EASE, MOTION_MEDIA } from "@/lib/motion/gsap";

interface HeroChoreographyProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * First-paint hero choreography:
 * - Never hides the LCP background image (`[data-hero-bg]`) on load.
 * - Runs a single overlapping wave across `[data-hero-lead]`, `[data-hero-support]`,
 *   and `[data-hero-actions]` with composite-only `transform` and `opacity`.
 * - Adds gentle scroll-scrubbed depth (`yPercent`) to `[data-hero-bg]` when motion is allowed.
 */
export function HeroChoreography({
  children,
  className,
}: HeroChoreographyProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      const lead = el.querySelectorAll("[data-hero-lead]");
      const support = el.querySelectorAll("[data-hero-support]");
      const actions = el.querySelectorAll("[data-hero-actions]");
      const bg = el.querySelector<HTMLElement>("[data-hero-bg]");

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.out, clearProps: "transform,opacity" },
      });

      if (lead.length > 0) {
        tl.from(lead, { opacity: 0, y: 14, duration: 0.52 }, 0);
      }
      if (support.length > 0) {
        tl.from(
          support,
          { opacity: 0, y: 8, duration: 0.46, stagger: { each: 0.05, ease: "power2.out" } },
          0.07
        );
      }
      if (actions.length > 0) {
        tl.from(
          actions,
          { opacity: 0, y: 6, duration: 0.42, stagger: { each: 0.06, ease: "power2.out" } },
          0.13
        );
      }

      if (bg) {
        gsap.set(bg, { scale: 1.06 });
        gsap.to(bg, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      const items = el.querySelectorAll(
        "[data-hero-lead], [data-hero-support], [data-hero-actions]"
      );
      if (items.length > 0) {
        gsap.from(items, {
          opacity: 0,
          duration: 0.18,
          ease: "none",
          clearProps: "opacity",
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

interface DepthHeroChoreographyProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Multi-plane GSAP depth-pop hero choreography:
 * - Layer 0 (`[data-depth-bg]`): Sunrise jungle backdrop (stays visible for LCP; slow scroll depth)
 * - Layer 1 (`[data-depth-text]`): Monumental centered display typography behind Sigiriya (sinks behind rock on scroll)
 * - Layer 2 (`[data-depth-rock]`): Isolated Sigiriya cutout popping forward on load & scaling closer on scroll
 * - Layer 3 (`[data-depth-cta]`): Top interactive layer carrying CTA & desk stats cleanly above all layers
 * - Pointer-fine inner layers (`[data-depth-bg-tilt]`, `[data-depth-text-tilt]`, `[data-depth-rock-tilt]`)
 *   use `gsap.quickTo()` for smooth interpolated 3D cursor parallax without colliding with scroll transforms.
 */
export function DepthHeroChoreography({
  children,
  className,
}: DepthHeroChoreographyProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      const bg = el.querySelector<HTMLElement>("[data-depth-bg]");
      const text = el.querySelector<HTMLElement>("[data-depth-text]");
      const rock = el.querySelector<HTMLElement>("[data-depth-rock]");
      const bgTilt = el.querySelector<HTMLElement>("[data-depth-bg-tilt]");
      const textTilt = el.querySelector<HTMLElement>("[data-depth-text-tilt]");
      const rockTilt = el.querySelector<HTMLElement>("[data-depth-rock-tilt]");
      const kicker = el.querySelectorAll("[data-depth-kicker]");
      const ctas = el.querySelectorAll("[data-depth-cta]");

      let introComplete = false;
      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.out },
        onComplete: () => {
          introComplete = true;
        },
      });

      // Entrance runs exclusively on inner tilt containers so scroll transforms on outer nodes never collide
      if (bgTilt) {
        tl.fromTo(
          bgTilt,
          { scale: 1.09 },
          { scale: 1.04, duration: 1.05, ease: MOTION_EASE.out },
          0
        );
      }

      if (textTilt) {
        tl.fromTo(
          textTilt,
          { opacity: 0, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.68,
            ease: MOTION_EASE.out,
          },
          0.02
        );
      }

      if (rockTilt) {
        tl.fromTo(
          rockTilt,
          { y: 46, scale: 0.92 },
          {
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: MOTION_EASE.editorial,
          },
          0.06
        );
      }

      if (kicker.length > 0) {
        tl.from(
          kicker,
          {
            opacity: 0,
            y: 10,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          0.12
        );
      }

      if (ctas.length > 0) {
        tl.from(
          ctas,
          {
            opacity: 0,
            y: 14,
            duration: 0.48,
            stagger: { each: 0.06, ease: "power2.out" },
            clearProps: "transform,opacity",
          },
          0.18
        );
      }

      // Multi-plane scroll-scrubbed depth separation on outer layer nodes
      const scrollConfig = {
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };

      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: 0 },
          {
            yPercent: 9,
            ease: "none",
            immediateRender: false,
            scrollTrigger: scrollConfig,
          }
        );
      }

      if (text) {
        gsap.fromTo(
          text,
          { yPercent: 0, opacity: 1 },
          {
            yPercent: 28,
            opacity: 0.4,
            ease: "none",
            immediateRender: false,
            scrollTrigger: scrollConfig,
          }
        );
      }

      if (rock) {
        gsap.fromTo(
          rock,
          { yPercent: 0, scale: 1 },
          {
            yPercent: -5,
            scale: 1.07,
            ease: "none",
            immediateRender: false,
            scrollTrigger: scrollConfig,
          }
        );
      }

      // Pointer-fine interpolated 3D diorama parallax on inner tilt nodes once intro settles
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const quickBgX = bgTilt
          ? gsap.quickTo(bgTilt, "x", { duration: 0.75, ease: MOTION_EASE.out })
          : null;
        const quickTextX = textTilt
          ? gsap.quickTo(textTilt, "x", { duration: 0.65, ease: MOTION_EASE.out })
          : null;
        const quickTextY = textTilt
          ? gsap.quickTo(textTilt, "y", { duration: 0.65, ease: MOTION_EASE.out })
          : null;
        const quickRockX = rockTilt
          ? gsap.quickTo(rockTilt, "x", { duration: 0.6, ease: MOTION_EASE.out })
          : null;
        const quickRockY = rockTilt
          ? gsap.quickTo(rockTilt, "y", { duration: 0.6, ease: MOTION_EASE.out })
          : null;

        const handlePointerMove = (e: PointerEvent) => {
          if (!introComplete) return;
          const rect = el.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          quickBgX?.(-nx * 6);
          quickTextX?.(-nx * 10);
          quickTextY?.(-ny * 4);
          quickRockX?.(nx * 14);
          quickRockY?.(ny * 6);
        };

        const handlePointerLeave = () => {
          if (!introComplete) return;
          quickBgX?.(0);
          quickTextX?.(0);
          quickTextY?.(0);
          quickRockX?.(0);
          quickRockY?.(0);
        };

        el.addEventListener("pointermove", handlePointerMove);
        el.addEventListener("pointerleave", handlePointerLeave);
        return () => {
          el.removeEventListener("pointermove", handlePointerMove);
          el.removeEventListener("pointerleave", handlePointerLeave);
        };
      }
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      const items = el.querySelectorAll(
        "[data-depth-kicker], [data-depth-text], [data-depth-cta]"
      );
      if (items.length > 0) {
        gsap.from(items, {
          opacity: 0,
          duration: 0.18,
          ease: "none",
          clearProps: "opacity",
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  parallaxBg?: boolean;
}

/**
 * Single editorial container reveal on first scroll entry (`once: true`).
 * Optionally scrubs a `[data-parallax-bg]` child for subtle depth.
 */
export function ScrollReveal({
  children,
  className,
  y = 14,
  parallaxBg = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      gsap.from(el, {
        opacity: 0,
        y,
        duration: 0.48,
        ease: MOTION_EASE.out,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      if (parallaxBg) {
        const bg = el.querySelector<HTMLElement>("[data-parallax-bg]");
        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.08, yPercent: -4 },
            {
              scale: 1.08,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      gsap.from(el, {
        opacity: 0,
        duration: 0.18,
        ease: "none",
        clearProps: "opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [y, parallaxBg]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  /** Use ScrollTrigger.batch() for multi-row grids so lower rows reveal on entry. */
  batch?: boolean;
}

/**
 * Choreographed grid entrance using non-uniform shrinking delays (`power2.out` stagger).
 * Animates direct children on first scroll entry (`once: true`) and never blocks clicks.
 */
export function StaggerGrid({
  children,
  className,
  batch = false,
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = Array.from(container.children) as HTMLElement[];
    if (items.length === 0) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      if (batch) {
        const revealBatch = (entered: Element[]) => {
          gsap.to(entered, {
            opacity: 1,
            y: 0,
            duration: 0.44,
            ease: MOTION_EASE.out,
            stagger: { each: 0.055, ease: "power2.out" },
            clearProps: "transform,opacity",
            overwrite: true,
          });
        };
        gsap.set(items, { opacity: 0, y: 14 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        });
      } else {
        gsap.from(items, {
          opacity: 0,
          y: 14,
          duration: 0.44,
          ease: MOTION_EASE.out,
          stagger: { each: 0.055, ease: "power2.out" },
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        });
      }
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      gsap.from(items, {
        opacity: 0,
        duration: 0.18,
        ease: "none",
        clearProps: "opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 92%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [batch]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface DirectionalSwapProps {
  triggerKey: string | number;
  direction: 1 | -1;
  children: React.ReactNode;
  className?: string;
}

/**
 * Directional view swap for multi-step flows (Forward enters from right, Back from left).
 * Skips animation on initial mount and interrupts any in-flight tween on rapid triggers.
 */
export function DirectionalSwap({
  triggerKey,
  direction,
  children,
  className,
}: DirectionalSwapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    const { gsap } = getGsap();
    gsap.killTweensOf(el);

    const reduced = window.matchMedia(MOTION_MEDIA.reduced).matches;
    gsap.fromTo(
      el,
      {
        opacity: 0,
        x: reduced ? 0 : direction * 16,
      },
      {
        opacity: 1,
        x: 0,
        duration: reduced ? 0.14 : 0.22,
        ease: MOTION_EASE.out,
        clearProps: "transform,opacity",
      }
    );
  }, [triggerKey, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface SettleInProps {
  children: React.ReactNode;
  className?: string;
  scale?: number;
  y?: number;
}

/**
 * Quick composite-only settle for confirmation states and disclosure panels.
 * Starts from scale >= 0.96 (never scale(0)) and honors prefers-reduced-motion.
 */
export function SettleIn({
  children,
  className,
  scale = 0.985,
  y = 6,
}: SettleInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { gsap } = getGsap();
    gsap.killTweensOf(el);

    const reduced = window.matchMedia(MOTION_MEDIA.reduced).matches;
    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: reduced ? 0 : y,
        scale: reduced ? 1 : scale,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: reduced ? 0.15 : 0.22,
        ease: MOTION_EASE.out,
        clearProps: "transform,opacity",
      }
    );
  }, [scale, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
