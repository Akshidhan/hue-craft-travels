"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CarFront,
  ChevronDown,
  FileCheck2,
  Globe2,
  Hotel,
  MapPin,
  Menu,
  MessageCircle,
  Palmtree,
  Plane,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CurrencySwitcher } from "@/components/common/CurrencySwitcher";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { siteConfig } from "@/i18n/en";

const TOUR_LINKS = [
  {
    href: "/sri-lanka-tours",
    label: "Sri Lanka tours",
    desc: "Private trips across hills, beaches, culture and wildlife",
    icon: Palmtree,
  },
  {
    href: "/international-tours",
    label: "Trips abroad",
    desc: "Japan, Europe, Dubai, Maldives, Singapore & beyond",
    icon: Globe2,
  },
  {
    href: "/domestic-tours",
    label: "Local tours",
    desc: "Family, couples & corporate island breaks",
    icon: MapPin,
  },
];

const SERVICE_LINKS = [
  {
    href: "/visa-services",
    label: "Visa help",
    desc: "22 country guides, checklists & form checks",
    icon: FileCheck2,
  },
  {
    href: "/flights",
    label: "Flights",
    desc: "Dedicated international & multi-city ticketing desk",
    icon: Plane,
  },
  {
    href: "/vehicles",
    label: "Cars and vans",
    desc: "Sedans, SUVs, touring vans, KDH & airport transfers",
    icon: CarFront,
  },
  {
    href: "/hotels",
    label: "Hotels & stays",
    desc: "Boutique villas, resorts, tea bungalows & homestays",
    icon: Hotel,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"tours" | "services" | null>(null);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toursTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const lastScrollYRef = useRef(0);
  const anchorScrollYRef = useRef(0);
  const scrollDirRef = useRef<"up" | "down" | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to enquire about planning a trip.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close open menus on Escape (returning focus to the trigger) or clicking outside the nav
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (openMenu === "tours") {
          setOpenMenu(null);
          toursTriggerRef.current?.focus();
        } else if (openMenu === "services") {
          setOpenMenu(null);
          servicesTriggerRef.current?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus();
        }
      }
    }
    function handlePointerDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [openMenu, mobileOpen]);

  // Reset navbar visibility when navigating to a new route
  useEffect(() => {
    setNavHidden(false);
    setOpenMenu(null);
    setMobileOpen(false);
    const y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    lastScrollYRef.current = y;
    anchorScrollYRef.current = y;
    scrollDirRef.current = null;
    setScrolled(y > 24);
  }, [pathname]);

  // Slide fixed navbar up out of viewport on scroll down and smoothly back in on scroll up
  useEffect(() => {
    const initialY = Math.max(
      0,
      window.scrollY || document.documentElement.scrollTop || 0
    );
    lastScrollYRef.current = initialY;
    anchorScrollYRef.current = initialY;
    setScrolled(initialY > 24);

    const handleScroll = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        const currentY = Math.max(
          0,
          window.scrollY || document.documentElement.scrollTop || 0
        );
        const step = currentY - lastScrollYRef.current;
        lastScrollYRef.current = currentY;

        setScrolled(currentY > 24);

        if (step === 0) return;

        const nextDir: "down" | "up" = step > 0 ? "down" : "up";
        if (scrollDirRef.current !== nextDir) {
          scrollDirRef.current = nextDir;
          anchorScrollYRef.current = currentY - step;
        }
        const travel = Math.abs(currentY - anchorScrollYRef.current);

        const activeEl = document.activeElement;
        const keyboardFocusInside =
          headerRef.current !== null &&
          activeEl instanceof HTMLElement &&
          headerRef.current.contains(activeEl) &&
          activeEl.matches(":focus-visible");

        if (currentY <= 32 || mobileOpen || openMenu !== null || keyboardFocusInside) {
          setNavHidden(false);
        } else if (nextDir === "down" && currentY > 48 && travel >= 10) {
          setNavHidden(true);
        } else if (nextDir === "up" && travel >= 8) {
          setNavHidden(false);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [mobileOpen, openMenu]);

  return (
    <>
      {pathname !== "/" && (
        <div aria-hidden="true" className="h-navbar shrink-0" />
      )}

      <header
        ref={headerRef}
        data-hidden={navHidden ? "true" : "false"}
        onFocusCapture={(e) => {
          if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
            setNavHidden(false);
          }
        }}
        className={cn(
          "navbar-slide fixed inset-x-0 top-0 z-50 border-b border-sage-border bg-cream/98 backdrop-blur-sm",
          navHidden
            ? "pointer-events-none shadow-none"
            : scrolled
              ? "pointer-events-auto shadow-md shadow-forest/10"
              : "pointer-events-auto shadow-none"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to main content
        </a>

        {/* Main Nav Bar */}
        <div className="section-container flex h-20 items-center justify-between gap-3">
          <Link href="/" aria-label={siteConfig.brandName} className="shrink-0">
            <Logo variant="dark" />
          </Link>

          {/* Desktop Nav — Figtree Medium 16px, Ink #14231C */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex"
            onMouseLeave={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setOpenMenu(null);
              }
            }}
          >
            <Link
              href="/"
              aria-current={isActive("/") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-base font-medium transition-colors",
                isActive("/")
                  ? "bg-sage text-forest"
                  : "text-ink hover:bg-sage/60 hover:text-forest"
              )}
            >
              Home
            </Link>

            {/* Tours Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                  setOpenMenu("tours");
                }
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setOpenMenu(null);
                }
              }}
            >
              <button
                ref={toursTriggerRef}
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "tours" ? null : "tours")
                }
                className={cn(
                  "press-feedback inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-base font-medium",
                  pathname.includes("-tours") || pathname.startsWith("/tours")
                    ? "bg-sage text-forest"
                    : "text-ink hover:bg-sage/60 hover:text-forest"
                )}
                aria-expanded={openMenu === "tours"}
                aria-controls="nav-tours-menu"
              >
                Tours
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 transition-transform duration-200 ease-out",
                    openMenu === "tours" && "rotate-180"
                  )}
                />
              </button>

              {openMenu === "tours" && (
                <div
                  id="nav-tours-menu"
                  className="popover-enter absolute left-0 top-full pt-2"
                >
                  <div className="w-80 rounded-2xl border border-sage-border bg-white p-2 shadow-lg">
                    {TOUR_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-cream"
                        >
                          <Icon
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          />
                          <div>
                            <div className="text-body-sm font-semibold text-forest">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-caption text-ink/75">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                  setOpenMenu("services");
                }
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setOpenMenu(null);
                }
              }}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "services" ? null : "services")
                }
                className={cn(
                  "press-feedback inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-base font-medium",
                  ["/visa-services", "/flights", "/vehicles", "/hotels"].some(
                    (p) => pathname.startsWith(p)
                  )
                    ? "bg-sage text-forest"
                    : "text-ink hover:bg-sage/60 hover:text-forest"
                )}
                aria-expanded={openMenu === "services"}
                aria-controls="nav-services-menu"
              >
                Services
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 transition-transform duration-200 ease-out",
                    openMenu === "services" && "rotate-180"
                  )}
                />
              </button>

              {openMenu === "services" && (
                <div
                  id="nav-services-menu"
                  className="popover-enter absolute left-0 top-full pt-2"
                >
                  <div className="w-80 rounded-2xl border border-sage-border bg-white p-2 shadow-lg">
                    {SERVICE_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-cream"
                        >
                          <Icon
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                          />
                          <div>
                            <div className="text-body-sm font-semibold text-forest">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-caption text-ink/75">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/experiences"
              aria-current={isActive("/experiences") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-base font-medium transition-colors",
                isActive("/experiences")
                  ? "bg-sage text-forest"
                  : "text-ink hover:bg-sage/60 hover:text-forest"
              )}
            >
              Experiences
            </Link>

            <Link
              href="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-base font-medium transition-colors",
                isActive("/about")
                  ? "bg-sage text-forest"
                  : "text-ink hover:bg-sage/60 hover:text-forest"
              )}
            >
              About us
            </Link>

            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-base font-medium transition-colors",
                isActive("/contact")
                  ? "bg-sage text-forest"
                  : "text-ink hover:bg-sage/60 hover:text-forest"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Controls: Currency Switcher + Main Forest Green Button */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <CurrencySwitcher />
            <Link
              href="/customise-trip"
              className="btn-main !px-6 !py-3 text-body-sm"
            >
              Plan my trip
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <CurrencySwitcher compact />
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="press-feedback inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-forest/25 bg-white text-forest"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="drawer-enter border-t border-sage-border bg-cream lg:hidden"
          >
            <div className="section-container max-h-drawer space-y-5 overflow-y-auto py-6">
              {/* Primary CTAs right at the top on mobile */}
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/customise-trip"
                  onClick={() => setMobileOpen(false)}
                  className="btn-main w-full sm:flex-1"
                >
                  Plan my trip
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-quiet w-full bg-white sm:flex-1"
                >
                  <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-forest">
                  Tours &amp; Experiences
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Link
                    href="/sri-lanka-tours"
                    aria-current={isActive("/sri-lanka-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/sri-lanka-tours")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Sri Lanka tours
                  </Link>
                  <Link
                    href="/international-tours"
                    aria-current={isActive("/international-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/international-tours")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Trips abroad
                  </Link>
                  <Link
                    href="/domestic-tours"
                    aria-current={isActive("/domestic-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/domestic-tours")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Local tours
                  </Link>
                  <Link
                    href="/experiences"
                    aria-current={isActive("/experiences") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/experiences")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Experiences
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-forest">
                  Travel Services
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Link
                    href="/visa-services"
                    aria-current={isActive("/visa-services") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/visa-services")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Visa help
                  </Link>
                  <Link
                    href="/flights"
                    aria-current={isActive("/flights") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/flights")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Flights
                  </Link>
                  <Link
                    href="/vehicles"
                    aria-current={isActive("/vehicles") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/vehicles")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Cars and vans
                  </Link>
                  <Link
                    href="/hotels"
                    aria-current={isActive("/hotels") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/hotels")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Hotels &amp; stays
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-forest">
                  elsewhere
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <Link
                    href="/"
                    aria-current={isActive("/") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    aria-current={isActive("/about") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/about")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    About us
                  </Link>
                  <Link
                    href="/contact"
                    aria-current={isActive("/contact") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-body-sm font-medium",
                      isActive("/contact")
                        ? "border-forest bg-sage text-forest"
                        : "border-sage-border bg-white text-ink"
                    )}
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
