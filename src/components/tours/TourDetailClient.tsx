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
import { QuickEnquiryModal } from "@/components/common/QuickEnquiryModal";
import {
  HeroChoreography,
  SettleIn,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { buildWhatsAppUrl, cn, formatCurrency } from "@/lib/utils";
import type { EnquiryType, TourPackage } from "@/types/domain";

export function TourDetailClient({ tour }: { tour: TourPackage }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [openDay, setOpenDay] = useState<number>(1);

  const enquiryType: EnquiryType =
    tour.tour_type === "international"
      ? "tour_international"
      : tour.tour_type === "inbound"
        ? "tour_inbound"
        : "tour_domestic";

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Hue Craft, I'm interested in the package "${tour.title}" (${tour.duration_days}D/${tour.duration_nights}N, starting ${formatCurrency(tour.starting_price, tour.currency)}).`
  );

  return (
    <>
      {/* Hero Banner */}
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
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
          <div className="absolute inset-0 bg-gradient-to-t from-[#082B21] via-[#0B3B2E]/60 to-transparent" />
          <div className="section-container relative z-10">
            <div
              data-hero-support
              className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E0B764]"
            >
              <span>
                {tour.tour_type === "international"
                  ? "International Holiday"
                  : tour.tour_type === "inbound"
                    ? "Sri Lanka Inbound Tour"
                    : "Domestic Package (LKR)"}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                {tour.destination}
              </span>
            </div>

            <h1
              data-hero-lead
              className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            >
              {tour.title}
            </h1>

            <div data-hero-actions className="mt-6 flex flex-wrap gap-2">
              {tour.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#FAF7F2]/25 bg-white/10 px-3.5 py-1 text-xs font-medium backdrop-blur-xs"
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
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <Calendar className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Duration &amp; Dates
                </p>
                <p className="mt-1 text-sm font-bold text-[#0B3B2E]">
                  {tour.duration_days} Days / {tour.duration_nights} Nights
                </p>
                <p className="mt-1 text-xs text-[#4E5D57]">
                  {tour.travel_dates_info}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <Hotel className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Accommodation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#17211E]">
                  {tour.accommodation_summary}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <CarFront className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Transport
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#17211E]">
                  {tour.transport_info}
                </p>
              </div>
            </StaggerGrid>

            {/* Daily Itinerary Accordion */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
                Day-by-Day Schedule
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
                Daily Itinerary
              </h2>
              <div className="mt-5 space-y-3">
                {tour.itinerary.map((item) => {
                  const isOpen = openDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className="overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? 0 : item.day)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B3B2E] text-xs font-bold text-[#E0B764]">
                            D{item.day}
                          </span>
                          <div>
                            <h3 className="text-sm font-semibold text-[#0B3B2E] sm:text-base">
                              {item.title}
                            </h3>
                            {(item.overnight || item.meals) && (
                              <p className="mt-0.5 text-xs text-[#4E5D57]">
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
                            "h-5 w-5 shrink-0 text-[#4E5D57] transition-transform duration-200 ease-[var(--ease-out)]",
                            isOpen && "rotate-180 text-[#0B3B2E]"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <SettleIn
                          scale={1}
                          y={4}
                          className="border-t border-[#F1EAE0] px-5 py-4 text-sm leading-relaxed text-[#4E5D57]"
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
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  Included Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#17211E]">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  Excluded Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4E5D57]">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#B45B3E]" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="rounded-2xl border border-[#E3D9C8] bg-[#F1EAE0]/70 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B3B2E]">
                <ShieldCheck className="h-4 w-4 text-[#C6973F]" />
                Package Terms &amp; Conditions
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                {tour.terms_conditions}
              </p>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-lg sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
                Starting Package Rate
              </p>
              <p className="mt-1 font-display text-4xl font-semibold text-[#0B3B2E]">
                {formatCurrency(tour.starting_price, tour.currency)}
              </p>
              <p className="mt-1 text-xs text-[#4E5D57]">
                Per person indicative starting rate · 100% customisable
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="press-feedback w-full rounded-full bg-[#0B3B2E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442]"
                >
                  Book / Enquire About This Tour
                </button>
                <Link
                  href={`/customise-trip?ref=${encodeURIComponent(tour.title)}`}
                  className="press-feedback flex w-full items-center justify-center gap-2 rounded-full border border-[#0B3B2E]/25 bg-[#FAF7F2] px-6 py-3 text-sm font-semibold text-[#0B3B2E] hover:border-[#0B3B2E]"
                >
                  <Compass className="h-4 w-4 text-[#C6973F]" aria-hidden="true" />
                  Customise This Itinerary
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback flex w-full items-center justify-center gap-2 rounded-full border border-[#15803D]/35 px-6 py-3 text-sm font-semibold text-[#15803D] hover:bg-[#E6F0EC]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Discuss on WhatsApp
                </a>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#F1EAE0] pt-5 text-xs text-[#4E5D57]">
                <p>✓ Instant unique booking reference (`HC-YYYY-XXXX`)</p>
                <p>✓ Flights, hotels &amp; visa support bundled on request</p>
                <p>✓ Dedicated Sri Lanka travel specialist</p>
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
        defaultCurrency={tour.currency}
        extraDetails={{
          package_slug: tour.slug,
          destination: tour.destination,
          duration: `${tour.duration_days}D/${tour.duration_nights}N`,
          starting_price: `${tour.currency} ${tour.starting_price}`,
        }}
      />
    </>
  );
}
