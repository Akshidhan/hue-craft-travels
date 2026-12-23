"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CarFront,
  ChevronDown,
  Compass,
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
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { siteConfig } from "@/i18n/en";

const TOUR_LINKS = [
  {
    href: "/international-tours",
    label: "International Tours",
    desc: "Japan, Europe, Dubai, Maldives, Singapore & beyond",
    icon: Globe2,
  },
  {
    href: "/sri-lanka-tours",
    label: "Sri Lanka Tours",
    desc: "Curated inbound journeys across all 12 island regions",
    icon: Palmtree,
  },
  {
    href: "/domestic-tours",
    label: "Domestic Tours",
    desc: "Family, corporate & weekend breaks priced in LKR",
    icon: MapPin,
  },
];

const SERVICE_LINKS = [
  {
    href: "/visa-services",
    label: "Visa Services",
    desc: "22 country guides, checklists & documentation support",
    icon: FileCheck2,
  },
  {
    href: "/flights",
    label: "Flight Booking",
    desc: "Dedicated international & multi-city ticketing desk",
    icon: Plane,
  },
  {
    href: "/vehicles",
    label: "Vehicle Rental",
    desc: "Cars, SUVs, KDH vans, minibuses & airport transfers",
    icon: CarFront,
  },
  {
    href: "/hotels",
    label: "Hotels & Accommodation",
    desc: "Luxury resorts, boutique villas, homestays & more",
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

        // Accumulate continuous travel distance in current direction so gentle
        // trackpad/120Hz scrolling triggers reliably without micro-jitter
        const nextDir: "down" | "up" = step > 0 ? "down" : "up";
        if (scrollDirRef.current !== nextDir) {
          scrollDirRef.current = nextDir;
          anchorScrollYRef.current = currentY - step;
        }
        const travel = Math.abs(currentY - anchorScrollYRef.current);

        // Only lock visible for keyboard focus (:focus-visible), never after mouse clicks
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
      {/* Layout spacer on secondary pages so fixed 81px header never covers top page headings;
          homepage hero spans full 100svh and reserves explicit 81px navbar clearance internally. */}
      {pathname !== "/" && (
        <div aria-hidden="true" className="h-[81px] shrink-0" />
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
          "navbar-slide fixed inset-x-0 top-0 z-50 border-b border-[#E3D9C8] bg-[#FAF7F2]/98 backdrop-blur-sm",
          navHidden
            ? "pointer-events-none shadow-none"
            : scrolled
              ? "pointer-events-auto shadow-md shadow-[#082B21]/10"
              : "pointer-events-auto shadow-none"
        )}
      >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0B3B2E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>

      {/* Main Nav Bar */}
      <div className="section-container flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={siteConfig.brandName}>
          <Logo variant="dark" />
        </Link>

        {/* Desktop Nav — 6 slots exposing all 12 destinations */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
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
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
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
                "press-feedback inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium",
                pathname.includes("-tours") || pathname.startsWith("/tours")
                  ? "bg-[#E6F0EC] text-[#0B3B2E]"
                  : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
              )}
              aria-expanded={openMenu === "tours"}
              aria-controls="nav-tours-menu"
            >
              Tours
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)]",
                  openMenu === "tours" && "rotate-180"
                )}
              />
            </button>

            {openMenu === "tours" && (
              <div
                id="nav-tours-menu"
                className="popover-enter absolute left-0 top-full pt-2"
              >
                <div className="w-80 rounded-2xl border border-[#E3D9C8] bg-white p-2 shadow-lg">
                  {TOUR_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-[#FAF7F2]"
                      >
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
                        />
                        <div>
                          <div className="text-sm font-semibold text-[#17211E]">
                            {item.label}
                          </div>
                          <p className="mt-0.5 text-xs text-[#4E5D57]">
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
                "press-feedback inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium",
                ["/visa-services", "/flights", "/vehicles", "/hotels"].some(
                  (p) => pathname.startsWith(p)
                )
                  ? "bg-[#E6F0EC] text-[#0B3B2E]"
                  : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
              )}
              aria-expanded={openMenu === "services"}
              aria-controls="nav-services-menu"
            >
              Services
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)]",
                  openMenu === "services" && "rotate-180"
                )}
              />
            </button>

            {openMenu === "services" && (
              <div
                id="nav-services-menu"
                className="popover-enter absolute left-0 top-full pt-2"
              >
                <div className="w-80 rounded-2xl border border-[#E3D9C8] bg-white p-2 shadow-lg">
                  {SERVICE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-[#FAF7F2]"
                      >
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
                        />
                        <div>
                          <div className="text-sm font-semibold text-[#17211E]">
                            {item.label}
                          </div>
                          <p className="mt-0.5 text-xs text-[#4E5D57]">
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
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/experiences")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            Travel Experiences
          </Link>

          <Link
            href="/about"
            aria-current={isActive("/about") ? "page" : undefined}
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/about")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/contact")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/85 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            Contact Us
          </Link>
        </nav>

        {/* Prominent CTAs: WhatsApp + Plan My Trip */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2 text-sm font-medium text-[#0B3B2E] hover:border-[#15803D] hover:bg-[#E6F0EC]"
          >
            <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            WhatsApp
          </a>
          <Link
            href="/customise-trip"
            className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-2 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442]"
          >
            <Compass className="h-4 w-4 text-[#E0B764]" aria-hidden="true" />
            Plan My Trip
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            href="/customise-trip"
            className="press-feedback inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B3B2E] px-3 py-2 text-xs font-semibold text-[#FAF7F2] sm:px-4"
          >
            <Compass
              className="hidden h-3.5 w-3.5 text-[#E0B764] sm:inline-block"
              aria-hidden="true"
            />
            Plan My Trip
          </Link>
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="press-feedback inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#8D8679] bg-white text-[#0B3B2E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer cleanly grouped without spec-sheet numbering */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="drawer-enter border-t border-[#E3D9C8] bg-[#FAF7F2] lg:hidden"
        >
          <div className="section-container max-h-[80vh] space-y-5 overflow-y-auto py-6">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#73531C]">
                Tours &amp; Experiences
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  href="/international-tours"
                  aria-current={isActive("/international-tours") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/international-tours")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  International Tours
                </Link>
                <Link
                  href="/sri-lanka-tours"
                  aria-current={isActive("/sri-lanka-tours") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/sri-lanka-tours")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Sri Lanka Tours
                </Link>
                <Link
                  href="/domestic-tours"
                  aria-current={isActive("/domestic-tours") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/domestic-tours")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Domestic Tours
                </Link>
                <Link
                  href="/experiences"
                  aria-current={isActive("/experiences") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/experiences")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Travel Experiences
                </Link>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#73531C]">
                Travel Services
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  href="/visa-services"
                  aria-current={isActive("/visa-services") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/visa-services")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Visa Services
                </Link>
                <Link
                  href="/flights"
                  aria-current={isActive("/flights") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/flights")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Flight Booking
                </Link>
                <Link
                  href="/vehicles"
                  aria-current={isActive("/vehicles") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/vehicles")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Vehicle Rental
                </Link>
                <Link
                  href="/hotels"
                  aria-current={isActive("/hotels") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/hotels")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Hotels &amp; Accommodation
                </Link>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#73531C]">
                Hue Craft
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  href="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  aria-current={isActive("/about") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/about")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  About Us
                </Link>
                <Link
                  href="/customise-trip"
                  aria-current={isActive("/customise-trip") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/customise-trip")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Customise Your Trip
                </Link>
                <Link
                  href="/contact"
                  aria-current={isActive("/contact") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl border px-3.5 py-3 text-sm font-medium",
                    isActive("/contact")
                      ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                      : "border-[#E3D9C8] bg-white text-[#17211E]"
                  )}
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/customise-trip"
                onClick={() => setMobileOpen(false)}
                className="press-feedback flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-3 text-sm font-semibold text-[#FAF7F2]"
              >
                <Compass className="h-4 w-4 text-[#E0B764]" aria-hidden="true" />
                Plan My Trip
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#15803D]/40 bg-white px-5 py-3 text-sm font-semibold text-[#0B3B2E]"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
