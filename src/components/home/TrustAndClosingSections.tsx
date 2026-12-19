"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  ChevronDown,
  Compass,
  Headphones,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  useFaqsQuery,
  useTestimonialsQuery,
} from "@/hooks/queries/use-catalog";
import { cn } from "@/lib/utils";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: "Complete One-Company Platform",
    description:
      "Flights, 22-country visa guidance, hotels, chauffeur vehicles, and tailor-made tours coordinated seamlessly by one team.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Compliant Operations",
    description:
      "Honest pricing in USD or LKR, ethical visa guidance with official embassy sources, and supplier-verified fleet availability.",
  },
  {
    icon: Award,
    title: "Local Sri Lankan Roots, Global Standards",
    description:
      "Deep island relationships supporting rural artisans, boutique estates, and vetted global partners across Asia, Europe, and Oceania.",
  },
  {
    icon: Headphones,
    title: "Human 24/7 WhatsApp Concierge",
    description:
      "Real travel consultants monitoring your arrival, hotel check-ins, and itinerary from your first enquiry until you return home.",
  },
];

export function TrustAndClosingSections() {
  const { data: testimonials = [] } = useTestimonialsQuery();
  const { data: faqs = [] } = useFaqsQuery();
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  return (
    <>
      {/* Section 12: Customised Tour Planning Banner */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B3B2E] p-8 text-[#FAF7F2] shadow-2xl sm:p-12 lg:p-16">
            <img
              src="/images/sri-lanka-ella.jpg"
              alt="Scenic Sri Lanka highlands"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6973F]/50 bg-[#082E24]/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#E0B764]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Signature Feature · Bespoke Trip Builder
                </span>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                  Customise Your Dream Trip in 4 Simple Steps
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
                  Choose your destinations, pace, budget, boutique hotels or
                  villas, private chauffeur vehicle, and authentic activities.
                  Our specialists will craft a personalised day-by-day itinerary
                  and tailored quotation.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <Link
                  href="/customise-trip"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C6973F] px-7 py-4 text-sm font-bold text-[#0B3B2E] shadow-lg transition hover:bg-[#d8aa50]"
                >
                  Start Customising My Trip
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-xs text-[#FAF7F2]/70">
                  Instant booking reference · Zero obligation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13: Why Choose Us */}
      <section className="border-y border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Why Choose Hue Craft"
            title="Built Around Trust, Clarity & Memorable Detail"
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E3D9C8] bg-white p-6"
                >
                  <div className="inline-flex rounded-xl bg-[#E6F0EC] p-3 text-[#0B3B2E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B3B2E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 14: Customer Testimonials */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Traveller Stories"
            title="Trusted by Travellers Worldwide & Across Sri Lanka"
            actionHref="/contact#feedback"
            actionLabel="Share Your Review"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(0, 4).map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex gap-1 text-[#C6973F]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-current"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#17211E]/90">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#F1EAE0] pt-4">
                  <p className="text-sm font-semibold text-[#0B3B2E]">
                    {t.customer_name}
                  </p>
                  <p className="text-xs text-[#4E5D57]">
                    {t.origin_country} · {t.trip_type}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Section 15: Frequently Asked Questions */}
      <section className="border-t border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container max-w-4xl">
          <SectionHeading
            eyebrow="Questions Answered"
            title="Frequently Asked Questions"
            subtitle="Clear answers about booking holidays, Sri Lanka travel seasons, visa guidance, and fleet charters."
            align="center"
          />
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C6973F]">
                        {faq.category}
                      </span>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#0B3B2E] sm:text-base">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#4E5D57] transition-transform",
                        isOpen && "rotate-180 text-[#0B3B2E]"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F1EAE0] px-6 py-4 text-sm leading-relaxed text-[#4E5D57]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
