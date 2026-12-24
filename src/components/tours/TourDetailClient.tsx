"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Calendar,
  CarFront,
  Check,
  ChevronDown,
  Compass,
  Hotel,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X as XIcon,
} from "lucide-react";
import { PriceDisplay } from "@/components/common/PriceDisplay";
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import {
  HeroChoreography,
  SettleIn,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { siteConfig } from "@/i18n/en";
import { formatCurrencyAmount } from "@/lib/currency";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { EnquiryType, TourPackage } from "@/types/domain";

export function TourDetailClient({ tour }: { tour: TourPackage }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [openDay, setOpenDay] = useState<number>(1);
  const { currency, formatPrice } = useCurrency();

  const isDomestic = tour.tour_type === "domestic";
  const enquiryType: EnquiryType =
    tour.tour_type === "international"
      ? "tour_international"
      : tour.tour_type === "inbound"
        ? "tour_inbound"
        : "tour_domestic";

  const dayLabel = `${tour.duration_days} ${tour.duration_days === 1 ? "day" : "days"}`;
  const durationDisplay =
    tour.duration_nights === 0
      ? `${dayLabel} trip`
      : `${dayLabel} / ${tour.duration_nights} ${tour.duration_nights === 1 ? "night" : "nights"}`;

  const formattedCurrent = isDomestic
    ? formatCurrencyAmount(tour.starting_price, "LKR")
    : formatPrice(tour.starting_price, tour.currency);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I'm interested in "${tour.title}" (${durationDisplay}, starting ${formattedCurrent}).`
  );

  return (
    <>
      {/* Hero Banner */}
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src={tour.images[0] || "/images/hero-sri-lanka.jpg"}
              alt={`${tour.title} — ${tour.destination}`}
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-40"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/65 to-transparent" />
          <div className="section-container relative z-10">
            <div
              data-hero-support
              className="flex flex-wrap items-center gap-2 text-body-sm font-medium text-sun-gold"
            >
              <span>
                {tour.tour_type === "international"
                  ? "Trip abroad"
                  : tour.tour_type === "inbound"
                    ? "Sri Lanka tour"
                    : "Local tour"}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" aria-hidden="true" />{" "}
                {tour.destination}
              </span>
            </div>

            <h1
              data-hero-lead
              className="mt-3 max-w-4xl font-display text-display-sm font-normal leading-display sm:text-6xl lg:text-7xl"
            >
              {tour.title}
            </h1>

            <div data-hero-actions className="mt-6 flex flex-wrap gap-2">
              {tour.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-cream/25 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-xs"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </section>
      </HeroChoreography>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="section-container py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 8 cols */}
          <div className="space-y-10 lg:col-span-8">
            {/* Key Overview Cards */}
            <StaggerGrid className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-sage-border bg-white p-5">
                <Calendar className="h-5 w-5 text-forest" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-medium text-ink/70">
                  Duration &amp; dates
                </p>
                <p className="mt-1 text-base font-bold text-forest">
                  {durationDisplay}
                </p>
                <p className="mt-1 text-sm text-ink/75">
                  {tour.travel_dates_info}
                </p>
              </div>
              <div className="rounded-2xl border border-sage-border bg-white p-5">
                <Hotel className="h-5 w-5 text-forest" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-medium text-ink/70">
                  Accommodation
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  {tour.accommodation_summary}
                </p>
              </div>
              <div className="rounded-2xl border border-sage-border bg-white p-5">
                <CarFront className="h-5 w-5 text-forest" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-medium text-ink/70">
                  Transport
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">
                  {tour.transport_info}
                </p>
              </div>
            </StaggerGrid>

            {/* Daily Itinerary Accordion */}
            <div>
              <p className="text-sm font-medium text-forest">
                Day-by-day route
              </p>
              <h2 className="mt-1 font-display text-heading font-normal leading-sub text-forest sm:text-display-sm">
                Daily <em className="italic">itinerary</em>
              </h2>
              <div className="mt-6 space-y-3">
                {tour.itinerary.map((item) => {
                  const isOpen = openDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className="overflow-hidden rounded-2xl border border-sage-border bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : item.day)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-sun-gold">
                            D{item.day}
                          </span>
                          <div>
                            <h3 className="font-sans text-lg font-bold text-forest">
                              {item.title}
                            </h3>
                            {(item.overnight || item.meals) && (
                              <p className="mt-0.5 text-sm text-ink/70">
                                {item.overnight ? `Overnight: ${item.overnight}` : ""}
                                {item.overnight && item.meals ? " · " : ""}
                                {item.meals ? `Meals: ${item.meals}` : ""}
                              </p>
                            )}
                          </div>
                        </div>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-5 w-5 shrink-0 text-ink/70 transition-transform duration-200 ease-out",
                            isOpen && "rotate-180 text-forest"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <SettleIn
                          scale={1}
                          y={4}
                          className="border-t border-sage px-5 py-4 text-base leading-relaxed text-ink/85"
                        >
                          {item.description}
                        </SettleIn>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included & Excluded Services */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-sage-border bg-white p-6">
                <h3 className="font-sans text-card font-bold text-forest">
                  What&apos;s included
                </h3>
                <ul className="mt-4 space-y-2.5 text-body-sm text-ink">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-forest" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-sage-border bg-white p-6">
                <h3 className="font-sans text-card font-bold text-forest">
                  Not included
                </h3>
                <ul className="mt-4 space-y-2.5 text-body-sm text-ink/80">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XIcon className="mt-1 h-4 w-4 shrink-0 text-ink/60" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="rounded-2xl border border-sage-border bg-sage/70 p-6">
              <div className="flex items-center gap-2 text-body-sm font-bold text-forest">
                <ShieldCheck className="h-4 w-4 text-forest" />
                Package terms &amp; conditions
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {tour.terms_conditions}
              </p>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-sage-border bg-white p-6 shadow-lg sm:p-7">
              <p className="text-sm font-medium text-ink/70">
                Starting from
              </p>
              <p className="mt-1">
                <PriceDisplay
                  amount={tour.starting_price}
                  baseCurrency={tour.currency}
                  fixed={isDomestic}
                  className="font-sans text-heading-sm font-bold text-forest"
                />
              </p>
              <p className="mt-1 text-sm text-ink/75">
                Per person indicative rate · 100% customisable
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-special w-full"
                >
                  Enquire about this trip
                </button>
                <Link
                  href={`/customise-trip?ref=${encodeURIComponent(tour.title)}`}
                  className="btn-main w-full"
                >
                  <Compass className="h-4 w-4 text-sun-gold" aria-hidden="true" />
                  Customise this route
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-quiet w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Discuss on WhatsApp
                </a>
              </div>

              <div className="mt-6 space-y-2 border-t border-sage pt-5 text-sm text-ink/80">
                <p>✓ Instant reference number (for example, EW-2026-1001)</p>
                <p>✓ Flights, hotels &amp; visa help bundled on request</p>
                <p>✓ One dedicated specialist in Colombo</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <QuickEnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        enquiryType={enquiryType}
        subjectTitle={tour.title}
        sourcePage={`/tours/${tour.slug}`}
        defaultCurrency={isDomestic ? "LKR" : currency}
        extraDetails={{
          package_slug: tour.slug,
          destination: tour.destination,
          duration: durationDisplay,
          starting_price: formattedCurrent,
        }}
      />
    </>
  );
}
