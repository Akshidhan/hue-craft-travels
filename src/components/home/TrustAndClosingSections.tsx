import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ChevronDown,
  Compass,
  Headphones,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  ScrollReveal,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import type { SiteFaq, Testimonial } from "@/types/domain";

interface TrustAndClosingSectionsProps {
  testimonials: Testimonial[];
  sampleTestimonialIds?: number[];
  visaCountryCount?: number;
  faqs: SiteFaq[];
}

export function TrustAndClosingSections({
  testimonials,
  sampleTestimonialIds = [],
  visaCountryCount = 22,
  faqs,
}: TrustAndClosingSectionsProps) {
  const sampleIdSet = new Set(sampleTestimonialIds);
  const visibleTestimonials = testimonials.slice(0, 4);
  const allShownAreSamples =
    visibleTestimonials.length > 0 &&
    visibleTestimonials.every((item) => sampleIdSet.has(item.id));

  const whyChooseItems = [
    {
      icon: Compass,
      title: "One Colombo Operations Desk",
      description: `Flights, ${visaCountryCount}-country visa guidance, hotels, chauffeur vehicles, and tailor-made tours coordinated by one team.`,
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
      title: "Direct WhatsApp Travel Desk",
      description:
        "Real travel consultants monitoring your arrival, hotel check-ins, and itinerary from your first enquiry until you return home.",
    },
  ];

  return (
    <>
      {/* Section 12: Customised Tour Planning Banner */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <ScrollReveal
            parallaxBg
            className="relative overflow-hidden rounded-3xl bg-[#0B3B2E] p-8 text-[#FAF7F2] shadow-xl sm:p-12 lg:p-16"
          >
            <div data-parallax-bg className="absolute inset-0">
              <Image
                src="/images/sri-lanka-ella.jpg"
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover opacity-25"
              />
            </div>
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium text-[#E0B764]">
                  Bespoke Trip Builder
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                  Build a Custom Itinerary in 4 Steps
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/90 sm:text-base">
                  Choose your destinations, pace, budget, boutique hotels or
                  villas, private chauffeur vehicle, and authentic activities.
                  Our specialists will prepare a personalised day-by-day route
                  and written quotation.
                </p>
              </div>
              <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
                <Link
                  href="/customise-trip"
                  className="press-feedback inline-flex min-h-12 items-center justify-center rounded-full bg-[#C6973F] px-7 py-3.5 text-sm font-bold text-[#0B3B2E] shadow-md hover:bg-[#d8aa50]"
                >
                  Start Customising My Trip
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 13: Why Choose Us */}
      <section className="border-y border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Why Choose Hue Craft"
            title="How Our Colombo Desk Works"
            align="center"
          />
          <StaggerGrid className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-t border-[#0B3B2E]/25 pt-5"
                >
                  <Icon
                    className="h-5 w-5 text-[#0B3B2E]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#0B3B2E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5D57]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 14: Customer Testimonials (sample cards explicitly marked, real approved reviews unbadged) */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow={allShownAreSamples ? "Preview Reviews" : "Traveller Reviews"}
            title={
              allShownAreSamples ? "Sample Traveller Stories" : "Traveller Stories"
            }
            subtitle={
              allShownAreSamples
                ? "Preview layout using sample stories during pre-launch staging. Verified client reviews will appear here after launch."
                : "Approved feedback submitted by Hue Craft travellers."
            }
            actionHref="/contact#feedback"
            actionLabel="Share Your Review"
          />
          {visibleTestimonials.length === 0 ? (
            <p className="mt-10 text-sm text-[#4E5D57]">
              Verified traveller reviews will appear here once published.
            </p>
          ) : (
            <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {visibleTestimonials.map((t) => {
                const isSample = sampleIdSet.has(t.id);
                return (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E3D9C8] bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="flex gap-1 text-[#9E7222]"
                          aria-label={`${t.rating} out of 5 stars`}
                        >
                          {Array.from({ length: t.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              aria-hidden="true"
                              className="h-4 w-4 fill-current"
                            />
                          ))}
                        </div>
                        {isSample && (
                          <span className="rounded-md bg-[#F1EAE0] px-2 py-0.5 text-xs font-medium text-[#4E5D57]">
                            Sample
                          </span>
                        )}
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
                        {t.origin_country}, {t.trip_type}
                      </p>
                    </footer>
                  </blockquote>
                );
              })}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* Section 15: Frequently Asked Questions (native HTML disclosure) */}
      <section className="border-t border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container max-w-4xl">
          <SectionHeading
            eyebrow="Questions Answered"
            title="Frequently Asked Questions"
            subtitle="Clear answers about booking holidays, Sri Lanka travel seasons, visa guidance, and fleet charters."
            align="center"
          />
          {faqs.length === 0 ? (
            <p className="mt-10 text-center text-sm text-[#4E5D57]">
              Frequently asked questions are being updated. Contact our travel
              desk directly with any question.
            </p>
          ) : (
            <div className="mt-10 space-y-3">
              {faqs.map((faq, idx) => (
                <details
                  key={faq.id}
                  open={idx === 0}
                  className="group overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white"
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <span className="block">
                      <span className="block text-xs font-medium text-[#73531C]">
                        {faq.category}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[#0B3B2E] sm:text-base">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#4E5D57] transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180 group-open:text-[#0B3B2E] motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="border-t border-[#F1EAE0] px-6 py-4 text-sm leading-relaxed text-[#4E5D57]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
