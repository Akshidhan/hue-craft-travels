"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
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
  Sparkles,
  CarFront,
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
    desc: "Curated inbound journeys across all 12 iconic regions",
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

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to enquire about planning a trip.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3D9C8]/80 bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Top slim utility strip */}
      <div className="hidden border-b border-[#E3D9C8]/60 bg-[#0B3B2E] text-[#FAF7F2]/90 lg:block">
        <div className="section-container flex h-8 items-center justify-between text-xs">
          <p className="tracking-wide">
            {siteConfig.tagline} &nbsp;·&nbsp; Sri Lanka &amp; Worldwide Travel
            Specialists
          </p>
          <div className="flex items-center gap-5">
            <span>{siteConfig.contact.phoneDisplay}</span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition hover:text-[#C6973F]"
            >
              {siteConfig.contact.email}
            </a>
            <Link
              href="/admin"
              className="text-[#FAF7F2]/65 transition hover:text-[#C6973F]"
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

        {/* Desktop Nav — Clean 6-slot architecture exposing all 12 destinations */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setOpenMenu(null)}
        >
          <Link
            href="/"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition",
              isActive("/")
                ? "text-[#0B3B2E] bg-[#E6F0EC]"
                : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            Home
          </Link>

          {/* Tours Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("tours")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "tours" ? null : "tours")
              }
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition",
                pathname.includes("-tours") || pathname.startsWith("/tours")
                  ? "bg-[#E6F0EC] text-[#0B3B2E]"
                  : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
              )}
              aria-expanded={openMenu === "tours"}
            >
              Tours
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  openMenu === "tours" && "rotate-180"
                )}
              />
            </button>

            {openMenu === "tours" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-80 rounded-2xl border border-[#E3D9C8] bg-white p-3 shadow-xl">
                  {TOUR_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-[#FAF7F2]"
                      >
                        <span className="mt-0.5 rounded-lg bg-[#E6F0EC] p-2 text-[#0B3B2E]">
                          <Icon className="h-4 w-4" />
                        </span>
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
            onMouseEnter={() => setOpenMenu("services")}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "services" ? null : "services")
              }
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition",
                ["/visa-services", "/flights", "/vehicles", "/hotels"].some(
                  (p) => pathname.startsWith(p)
                )
                  ? "bg-[#E6F0EC] text-[#0B3B2E]"
                  : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
              )}
              aria-expanded={openMenu === "services"}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  openMenu === "services" && "rotate-180"
                )}
              />
            </button>

            {openMenu === "services" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-80 rounded-2xl border border-[#E3D9C8] bg-white p-3 shadow-xl">
                  {SERVICE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-[#FAF7F2]"
                      >
                        <span className="mt-0.5 rounded-lg bg-[#E6F0EC] p-2 text-[#0B3B2E]">
                          <Icon className="h-4 w-4" />
                        </span>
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
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition",
              isActive("/experiences")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            Experiences
          </Link>

          <Link
            href="/about"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition",
              isActive("/about")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition",
              isActive("/contact")
                ? "bg-[#E6F0EC] text-[#0B3B2E]"
                : "text-[#17211E]/80 hover:bg-[#F1EAE0] hover:text-[#0B3B2E]"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Prominent CTAs: WhatsApp + Plan My Trip */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#0B3B2E] transition hover:border-[#25D366] hover:bg-[#25D366]/10"
          >
            <MessageCircle className="h-4 w-4 text-[#16A34A]" />
            WhatsApp
          </a>
          <Link
            href="/customise-trip"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-sm transition hover:bg-[#125442]"
          >
            <Compass className="h-4 w-4 text-[#C6973F]" />
            Plan My Trip
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/customise-trip"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B2E] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C6973F]" />
            Plan Trip
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="rounded-xl border border-[#E3D9C8] bg-white p-2 text-[#0B3B2E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer listing all 12 required navigation items */}
      {mobileOpen && (
        <div className="border-t border-[#E3D9C8] bg-[#FAF7F2] lg:hidden">
          <div className="section-container max-h-[80vh] space-y-5 overflow-y-auto py-6">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                1. Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                2. About Us
              </Link>
              <Link
                href="/visa-services"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                3. Visa Services
              </Link>
              <Link
                href="/flights"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                4. Flight Booking
              </Link>
              <Link
                href="/international-tours"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                5. International Tours
              </Link>
              <Link
                href="/sri-lanka-tours"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                6. Sri Lanka Tours
              </Link>
              <Link
                href="/domestic-tours"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                7. Domestic Tours
              </Link>
              <Link
                href="/vehicles"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                8. Vehicle Rental
              </Link>
              <Link
                href="/hotels"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                9. Hotels &amp; Stays
              </Link>
              <Link
                href="/experiences"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                10. Travel Experiences
              </Link>
              <Link
                href="/customise-trip"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                11. Customise Trip
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#17211E] shadow-xs"
              >
                12. Contact Us
              </Link>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/customise-trip"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-5 py-3 text-sm font-semibold text-[#FAF7F2]"
              >
                <Compass className="h-4 w-4 text-[#C6973F]" />
                Plan My Trip
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#16A34A]/40 bg-white px-5 py-3 text-sm font-semibold text-[#0B3B2E]"
              >
                <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
