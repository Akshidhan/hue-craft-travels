"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const LOADER_WEBP_SRC = "/brand/loader-cream.webp";
const LOADER_REDUCED_MOTION_SRC = "/brand/icon-cream.svg";
const HARD_TIMEOUT_MS = 6000;
const LOADER_IMAGE_FALLBACK_MS = 2500;
// Hold until the full cursive 'e' + pin-drop settles (~2.85s of the 3.2s 94-frame loop)
// so the 420ms ease-out dissolve finishes right on the completed mark before loop #2 resets to blank frame 0
const FULL_ANIMATION_MS = 2850;
const EXIT_DURATION_MS = 420;
const EXIT_DURATION_REDUCED_MS = 180;

type LoaderPhase = "loading-loader" | "loading-page" | "exiting" | "done";

function isImageRelevantToInitialView(img: HTMLImageElement): boolean {
  // Ignore responsive images hidden via CSS (e.g. hidden sm:block / sm:hidden)
  const rect = img.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;

  // Always wait for eager / high-priority images
  if (img.loading !== "lazy") return true;

  // Also wait for lazy images sitting inside or just below the initial viewport
  const viewportHeight =
    typeof window !== "undefined" ? window.innerHeight || 900 : 900;
  return rect.top < viewportHeight * 1.25;
}

function waitForImageElement(img: HTMLImageElement): Promise<void> {
  return new Promise((resolve) => {
    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined).finally(resolve);
      } else {
        resolve();
      }
    };

    if (img.complete) {
      finish();
      return;
    }

    const onDone = () => {
      img.removeEventListener("load", onDone);
      img.removeEventListener("error", onDone);
      finish();
    };

    img.addEventListener("load", onDone, { once: true });
    img.addEventListener("error", onDone, { once: true });
  });
}

export function AppLoader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  const [phase, setPhase] = useState<LoaderPhase>(
    isAdminRoute ? "done" : "loading-loader"
  );

  const loaderImgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mountTimeRef = useRef<number>(0);
  const loaderShownAtRef = useRef<number>(0);
  const hasStartedExitRef = useRef<boolean>(false);

  const startExit = useCallback(() => {
    if (hasStartedExitRef.current) return;
    hasStartedExitRef.current = true;
    setPhase("exiting");
  }, []);

  const handleLoaderReady = useCallback(() => {
    const img = loaderImgRef.current;
    const advance = () => {
      setPhase((prev) => {
        if (prev !== "loading-loader") return prev;
        loaderShownAtRef.current = performance.now();
        return "loading-page";
      });
    };

    if (img && img.complete && img.naturalWidth > 0 && typeof img.decode === "function") {
      img.decode().catch(() => undefined).finally(advance);
    } else {
      advance();
    }
  }, []);

  // Lock page scroll while the opaque loader covers the viewport
  useEffect(() => {
    if (phase === "loading-loader" || phase === "loading-page") {
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = "";
      };
    }
    document.documentElement.style.overflow = "";
  }, [phase]);

  // Global hard 6-second timeout from initial mount — always reveals the website cleanly
  useEffect(() => {
    if (isAdminRoute || phase === "exiting" || phase === "done") return;

    if (mountTimeRef.current === 0) {
      mountTimeRef.current = performance.now();
    }

    const elapsed = performance.now() - mountTimeRef.current;
    const remainingHardMs = Math.max(0, HARD_TIMEOUT_MS - elapsed);

    const hardTimer = window.setTimeout(() => {
      startExit();
    }, remainingHardMs);

    return () => {
      window.clearTimeout(hardTimer);
    };
  }, [isAdminRoute, phase, startExit]);

  // Phase 1: Confirm loader image finished loading (handles pre-hydration cache hits + fallback)
  useEffect(() => {
    if (phase !== "loading-loader") return;

    const img = loaderImgRef.current;
    if (img && img.complete) {
      handleLoaderReady();
      return;
    }

    // Never block mounting the app indefinitely if the loader asset itself stalls
    const loaderFallbackTimer = window.setTimeout(() => {
      handleLoaderReady();
    }, LOADER_IMAGE_FALLBACK_MS);

    return () => {
      window.clearTimeout(loaderFallbackTimer);
    };
  }, [phase, handleLoaderReady]);

  // Phase 2: Page is now mounted behind the loader — wait for visible/eager images & fonts (capped by the 6s timeout)
  useEffect(() => {
    if (phase !== "loading-page") return;

    let cancelled = false;
    let raf2: number | undefined;
    let minDisplayTimer: number | undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;

        const container = contentRef.current;
        const allImages = container
          ? Array.from(container.querySelectorAll("img"))
          : [];
        const criticalImages = allImages.filter(isImageRelevantToInitialView);

        const imagePromises = criticalImages.map(waitForImageElement);
        const fontsPromise =
          document.fonts?.ready?.catch(() => undefined) ?? Promise.resolve();

        Promise.all([...imagePromises, fontsPromise]).then(() => {
          if (cancelled || hasStartedExitRef.current) return;

          const minMs = prefersReducedMotion ? 0 : FULL_ANIMATION_MS;
          const sinceLoaderShown =
            performance.now() -
            (loaderShownAtRef.current || mountTimeRef.current || performance.now());
          const sinceMount =
            performance.now() - (mountTimeRef.current || performance.now());
          const remainingBudget = Math.max(0, HARD_TIMEOUT_MS - sinceMount);
          const waitMore = Math.min(
            Math.max(0, minMs - sinceLoaderShown),
            remainingBudget
          );

          if (waitMore <= 16) {
            startExit();
          } else {
            minDisplayTimer = window.setTimeout(startExit, waitMore);
          }
        });
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      if (raf2 !== undefined) {
        window.cancelAnimationFrame(raf2);
      }
      if (minDisplayTimer !== undefined) {
        window.clearTimeout(minDisplayTimer);
      }
    };
  }, [phase, startExit]);

  // Phase 3: Finish GPU-composited exit transition and unmount the overlay
  useEffect(() => {
    if (phase !== "exiting") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = prefersReducedMotion
      ? EXIT_DURATION_REDUCED_MS
      : EXIT_DURATION_MS;

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, duration);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  const showChildren = isAdminRoute || phase !== "loading-loader";
  const showOverlay = !isAdminRoute && phase !== "done";
  const isExiting = phase === "exiting";

  return (
    <>
      {showOverlay && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading elsewhere Travels & Tours"
          aria-busy={!isExiting}
          data-exiting={isExiting ? "true" : "false"}
          className="site-loader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B3B2E] px-6"
        >
          <div className="site-loader-mark flex flex-col items-center">
            <picture>
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={LOADER_REDUCED_MOTION_SRC}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={loaderImgRef}
                src={LOADER_WEBP_SRC}
                alt="elsewhere Travels & Tours"
                width={480}
                height={388}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                onLoad={handleLoaderReady}
                onError={handleLoaderReady}
                className="h-auto w-[156px] select-none object-contain sm:w-[196px]"
              />
            </picture>
          </div>
        </div>
      )}

      {showChildren && <div ref={contentRef}>{children}</div>}
    </>
  );
}
