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
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toursTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const lastScrollYRef = useRef(0);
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

  // Slide navbar out on scroll down and smoothly back in on scroll up
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollYRef.current;

        // Keep visible at page top, when menus are open, or when keyboard focus is inside header
        const focusInsideHeader =
          headerRef.current !== null &&
          document.activeElement !== null &&
          headerRef.current.contains(document.activeElement);

        if (currentY <= 72 || mobileOpen || openMenu !== null || focusInsideHeader) {
          setNavHidden(false);
        } else if (delta >= 10 && currentY > 96) {
          setNavHidden(true);
        } else if (delta <= -6) {
          setNavHidden(false);
        }

        lastScrollYRef.current = currentY;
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
    <header
      ref={headerRef}
      onFocusCapture={() => setNavHidden(false)}
      className={cn(
        "sticky top-0 z-50 border-b border-[#E3D9C8] bg-[#FAF7F2] transition-transform duration-300 ease-[var(--ease-drawer)] will-change-transform motion-reduce:duration-150",
        navHidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0B3B2E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>

      {/* Top slim utility bar */}
      <div className="hidden border-b border-[#E3D9C8]/40 bg-[#0B3B2E] text-[#FAF7F2]/90 lg:block">
        <div className="section-container flex h-8 items-center justify-between text-xs">
          <p>Colombo Travel Desk: Inbound, Outbound &amp; Visa Assistance</p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
              className="tabular-nums transition-colors hover:text-[#E0B764]"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition-colors hover:text-[#E0B764]"
            >
              {siteConfig.contact.email}
            </a>
            <Link
              href="/admin"
              className="text-[#FAF7F2]/75 transition-colors hover:text-[#E0B764]"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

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
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/customise-trip"
            className="press-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-[#FAF7F2]"
          >
            <Compass className="h-3.5 w-3.5 text-[#E0B764]" aria-hidden="true" />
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
              <div className="grid grid-cols-2 gap-2">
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
              <div className="grid grid-cols-2 gap-2">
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
              <div className="grid grid-cols-2 gap-2">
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
  );
}
