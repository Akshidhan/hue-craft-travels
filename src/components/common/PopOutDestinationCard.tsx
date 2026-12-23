"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getGsap, MOTION_EASE, MOTION_MEDIA } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils";

export interface PopOutDestinationCardProps {
  href?: string;
  title: string;
  badge: string;
  subtitle: string;
  actionLabel?: string;
  bgImageUrl: string;
  subjectImageUrl?: string;
  size?: "large" | "medium" | "compact";
  sizes?: string;
  className?: string;
  /** Disable ScrollTrigger when rendered inside an interactive Admin preview box. */
  preview?: boolean;
  /** Optional corner label (e.g. country flag code). */
  topRightTag?: string;
}

/**
 * 3D Overflowing Pop-Out Destination Card:
 * - Outer wrapper keeps `overflow-visible` with dedicated top headroom so the
 *   extracted subject cutout physically breaks past the card's upper border.
 * - Background plate (`bgImageUrl`) stays framed inside the rounded card body.
 * - Foreground transparent subject PNG (`subjectImageUrl`) pops upward on scroll
 *   entry via GSAP ScrollTrigger and lifts with pointer-fine 3D depth parallax.
 * - Separate outer (scroll entrance) and inner (hover quickTo) transform wrappers
 *   prevent any transform collision, and `prefers-reduced-motion: reduce` collapses
 *   movement cleanly while preserving the overflowing layered silhouette.
 */
export function PopOutDestinationCard({
  href,
  title,
  badge,
  subtitle,
  actionLabel,
  bgImageUrl,
  subjectImageUrl,
  size = "medium",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  className,
  preview = false,
  topRightTag,
}: PopOutDestinationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const bgHoverRef = useRef<HTMLDivElement>(null);
  const subjectEnterRef = useRef<HTMLDivElement>(null);
  const subjectHoverRef = useRef<HTMLDivElement>(null);

  const hasSubject = Boolean(subjectImageUrl && subjectImageUrl.trim());
  const isUnoptimizedBg =
    bgImageUrl.startsWith("blob:") || bgImageUrl.startsWith("data:");
  const isUnoptimizedSubject =
    Boolean(subjectImageUrl) &&
    (subjectImageUrl!.startsWith("blob:") ||
      subjectImageUrl!.startsWith("data:"));

  useEffect(() => {
    const cardEl = cardRef.current;
    if (!cardEl) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.full, () => {
      const subjectEnter = subjectEnterRef.current;
      const subjectHover = subjectHoverRef.current;
      const bgHover = bgHoverRef.current;

      // 1. Scroll pop-out entrance (skipped in Admin live preview)
      if (!preview && subjectEnter) {
        gsap.fromTo(
          subjectEnter,
          { y: 28, scale: 0.9, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.68,
            ease: MOTION_EASE.out,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: cardEl,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      // 2. Pointer-fine 3D diorama lift & opposite-plane cursor parallax
      if (
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        (subjectHover || bgHover)
      ) {
        const subX = subjectHover
          ? gsap.quickTo(subjectHover, "x", {
              duration: 0.45,
              ease: MOTION_EASE.out,
            })
          : null;
        const subY = subjectHover
          ? gsap.quickTo(subjectHover, "y", {
              duration: 0.45,
              ease: MOTION_EASE.out,
            })
          : null;
        const subScale = subjectHover
          ? gsap.quickTo(subjectHover, "scale", {
              duration: 0.45,
              ease: MOTION_EASE.out,
            })
          : null;

        const bgX = bgHover
          ? gsap.quickTo(bgHover, "x", {
              duration: 0.55,
              ease: MOTION_EASE.out,
            })
          : null;
        const bgY = bgHover
          ? gsap.quickTo(bgHover, "y", {
              duration: 0.55,
              ease: MOTION_EASE.out,
            })
          : null;
        const bgScale = bgHover
          ? gsap.quickTo(bgHover, "scale", {
              duration: 0.55,
              ease: MOTION_EASE.out,
            })
          : null;

        const liftY = size === "large" ? -14 : size === "compact" ? -9 : -12;
        const liftScale = size === "large" ? 1.055 : 1.07;

        const onEnter = () => {
          subY?.(liftY);
          subScale?.(liftScale);
          bgScale?.(1.07);
        };

        const onMove = (e: PointerEvent) => {
          const rect = cardEl.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          subX?.(nx * 8);
          subY?.(liftY + ny * 3);
          bgX?.(-nx * 5);
          bgY?.(-ny * 3);
        };

        const onLeave = () => {
          subX?.(0);
          subY?.(0);
          subScale?.(1);
          bgX?.(0);
          bgY?.(0);
          bgScale?.(1.02);
        };

        cardEl.addEventListener("pointerenter", onEnter);
        cardEl.addEventListener("pointermove", onMove);
        cardEl.addEventListener("pointerleave", onLeave);

        return () => {
          cardEl.removeEventListener("pointerenter", onEnter);
          cardEl.removeEventListener("pointermove", onMove);
          cardEl.removeEventListener("pointerleave", onLeave);
        };
      }
    });

    mm.add(MOTION_MEDIA.reduced, () => {
      if (!preview && subjectEnterRef.current) {
        gsap.from(subjectEnterRef.current, {
          opacity: 0,
          duration: 0.18,
          ease: "none",
          clearProps: "opacity",
          scrollTrigger: {
            trigger: cardEl,
            start: "top 92%",
            once: true,
          },
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, [preview, size, subjectImageUrl]);

  const wrapperPadding =
    size === "large"
      ? "pt-12 sm:pt-14"
      : size === "compact"
        ? "pt-9 sm:pt-10"
        : "pt-10 sm:pt-12";

  const frameHeight =
    size === "large"
      ? "min-h-[340px] lg:h-full lg:min-h-[500px]"
      : size === "compact"
        ? "min-h-[215px]"
        : "min-h-[240px]";

  const subjectOverflowOffset =
    size === "large"
      ? "-top-12 sm:-top-14"
      : size === "compact"
        ? "-top-10 sm:-top-11"
        : "-top-11 sm:-top-12";

  const cardInner = (
    <div
      ref={cardRef}
      className={cn(
        "group relative flex h-full flex-col overflow-visible",
        wrapperPadding,
        className
      )}
    >
      {/* Inner Card Frame holding Background Plate + Top Badges + Bottom Text */}
      <div
        className={cn(
          "relative flex flex-1 flex-col justify-between overflow-visible rounded-2xl border border-[#0B3B2E]/15 bg-[#0B3B2E] shadow-lg shadow-[#082B21]/14 transition-colors duration-200 group-hover:border-[#C6973F]/75",
          frameHeight
        )}
      >
        {/* Clipped Background Layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div
            ref={bgHoverRef}
            className="relative h-full w-full scale-[1.02]"
          >
            <Image
              src={bgImageUrl || "/images/hero-sigiriya-bg.jpg"}
              alt={hasSubject ? "" : `${title} (${badge}) — ${subtitle}`}
              fill
              unoptimized={isUnoptimizedBg}
              sizes={sizes}
              className="object-cover object-center"
            />
          </div>

          {/* Warm golden-emerald rim highlight behind subject */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_60%,rgba(224,183,100,0.22)_0%,rgba(8,43,33,0.16)_52%,rgba(8,43,33,0.48)_100%)]"
          />

          {/* Subtle top sheen for badge contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#082B21]/55 to-transparent"
          />
        </div>

        {/* Top Badges inside Card Frame (z-10, sits behind overflowing tall spires cleanly) */}
        <div className="relative z-10 flex items-start justify-between gap-2 p-4">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#FAF7F2]/20 bg-[#082B21]/75 px-3 py-1 text-[11px] font-semibold text-[#E0B764] backdrop-blur-xs">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            {badge}
          </span>
          {topRightTag && (
            <span className="rounded-lg border border-[#FAF7F2]/20 bg-[#082B21]/75 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#FAF7F2] backdrop-blur-xs">
              {topRightTag}
            </span>
          )}
        </div>

        {/* OVERFLOWING 3D POP-OUT SUBJECT LAYER (breaks past top border!) */}
        {hasSubject && (
          <div
            ref={subjectEnterRef}
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-center overflow-visible",
              subjectOverflowOffset
            )}
          >
            <div
              ref={subjectHoverRef}
              className={cn(
                "relative h-full w-full origin-bottom",
                size === "large"
                  ? "mx-auto max-w-[94%]"
                  : size === "compact"
                    ? "mx-auto max-w-[88%]"
                    : "mx-auto max-w-[92%]"
              )}
            >
              <Image
                src={subjectImageUrl!}
                alt={`${title} (${badge}) iconic travel landmark`}
                fill
                unoptimized={isUnoptimizedSubject}
                sizes={sizes}
                className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(8,43,33,0.58)]"
              />
            </div>
          </div>
        )}

        {/* Bottom Grounding Scrim (clamped inside rounded card edge, ABOVE subject base) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 z-[25] rounded-b-2xl bg-gradient-to-t from-[#082B21]/96 via-[#082B21]/72 to-transparent",
            size === "large" ? "h-[46%]" : "h-[54%]"
          )}
        />

        {/* Foreground Typography Layer (z-30, always legible above subject base) */}
        <div className="relative z-30 mt-auto p-5 text-[#FAF7F2]">
          <h3
            className={cn(
              "font-display font-semibold leading-tight text-[#FAF7F2] drop-shadow-[0_2px_10px_rgba(8,43,33,0.7)]",
              size === "large"
                ? "text-3xl sm:text-4xl"
                : size === "compact"
                  ? "text-xl sm:text-2xl"
                  : "text-2xl sm:text-3xl"
            )}
          >
            {title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FAF7F2]/88">
            {subtitle}
          </p>
          {actionLabel && (
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#E0B764] underline-offset-4 group-hover:underline">
              {actionLabel}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (!href) {
    return cardInner;
  }

  return (
    <Link
      href={href}
      className={cn("block h-full overflow-visible focus-visible:rounded-2xl", className)}
    >
      {cardInner}
    </Link>
  );
}
