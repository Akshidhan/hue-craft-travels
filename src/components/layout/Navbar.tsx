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
          "navbar-slide fixed inset-x-0 top-0 z-50 border-b border-[#C9D6CE] bg-[#F7F5E9]/98 backdrop-blur-sm",
          navHidden
            ? "pointer-events-none shadow-none"
            : scrolled
              ? "pointer-events-auto shadow-md shadow-[#0B3B2E]/10"
              : "pointer-events-auto shadow-none"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0B3B2E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F7F5E9]"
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
                "rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors",
                isActive("/")
                  ? "bg-[#DCE6DF] text-[#0B3B2E]"
                  : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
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
                  "press-feedback inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[16px] font-medium",
                  pathname.includes("-tours") || pathname.startsWith("/tours")
                    ? "bg-[#DCE6DF] text-[#0B3B2E]"
                    : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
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
                  <div className="w-80 rounded-2xl border border-[#C9D6CE] bg-white p-2 shadow-lg">
                    {TOUR_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-[#F7F5E9]"
                        >
                          <Icon
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
                          />
                          <div>
                            <div className="text-[15px] font-semibold text-[#0B3B2E]">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-[13px] text-[#14231C]/75">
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
                  "press-feedback inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[16px] font-medium",
                  ["/visa-services", "/flights", "/vehicles", "/hotels"].some(
                    (p) => pathname.startsWith(p)
                  )
                    ? "bg-[#DCE6DF] text-[#0B3B2E]"
                    : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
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
                  <div className="w-80 rounded-2xl border border-[#C9D6CE] bg-white p-2 shadow-lg">
                    {SERVICE_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-[#F7F5E9]"
                        >
                          <Icon
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]"
                          />
                          <div>
                            <div className="text-[15px] font-semibold text-[#0B3B2E]">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-[13px] text-[#14231C]/75">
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
                "rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors",
                isActive("/experiences")
                  ? "bg-[#DCE6DF] text-[#0B3B2E]"
                  : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
              )}
            >
              Experiences
            </Link>

            <Link
              href="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors",
                isActive("/about")
                  ? "bg-[#DCE6DF] text-[#0B3B2E]"
                  : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
              )}
            >
              About us
            </Link>

            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-[16px] font-medium transition-colors",
                isActive("/contact")
                  ? "bg-[#DCE6DF] text-[#0B3B2E]"
                  : "text-[#14231C] hover:bg-[#DCE6DF]/60 hover:text-[#0B3B2E]"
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
              className="btn-main !px-6 !py-3 text-[15px]"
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
              className="press-feedback inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#0B3B2E]/25 bg-white text-[#0B3B2E]"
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
            className="drawer-enter border-t border-[#C9D6CE] bg-[#F7F5E9] lg:hidden"
          >
            <div className="section-container max-h-[80vh] space-y-5 overflow-y-auto py-6">
              <div>
                <p className="mb-2 text-sm font-bold text-[#0B3B2E]">
                  Tours &amp; Experiences
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Link
                    href="/sri-lanka-tours"
                    aria-current={isActive("/sri-lanka-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/sri-lanka-tours")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Sri Lanka tours
                  </Link>
                  <Link
                    href="/international-tours"
                    aria-current={isActive("/international-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/international-tours")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Trips abroad
                  </Link>
                  <Link
                    href="/domestic-tours"
                    aria-current={isActive("/domestic-tours") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/domestic-tours")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Local tours
                  </Link>
                  <Link
                    href="/experiences"
                    aria-current={isActive("/experiences") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/experiences")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Experiences
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-[#0B3B2E]">
                  Travel Services
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Link
                    href="/visa-services"
                    aria-current={isActive("/visa-services") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/visa-services")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Visa help
                  </Link>
                  <Link
                    href="/flights"
                    aria-current={isActive("/flights") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/flights")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Flights
                  </Link>
                  <Link
                    href="/vehicles"
                    aria-current={isActive("/vehicles") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/vehicles")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Cars and vans
                  </Link>
                  <Link
                    href="/hotels"
                    aria-current={isActive("/hotels") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/hotels")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Hotels &amp; stays
                  </Link>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-[#0B3B2E]">
                  elsewhere
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Link
                    href="/"
                    aria-current={isActive("/") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    aria-current={isActive("/about") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/about")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    About us
                  </Link>
                  <Link
                    href="/customise-trip"
                    aria-current={isActive("/customise-trip") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/customise-trip")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Plan my trip
                  </Link>
                  <Link
                    href="/contact"
                    aria-current={isActive("/contact") ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 text-[15px] font-medium",
                      isActive("/contact")
                        ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                        : "border-[#C9D6CE] bg-white text-[#14231C]"
                    )}
                  >
                    Contact
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href="/customise-trip"
                  onClick={() => setMobileOpen(false)}
                  className="btn-main w-full"
                >
                  Plan my trip
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-quiet w-full bg-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#0B3B2E]" aria-hidden="true" />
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
