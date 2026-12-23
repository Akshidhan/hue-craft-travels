import Link from "next/link";
import { Star } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FaqAccordion } from "@/components/home/FaqAccordion";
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

const FOUR_STEPS = [
  {
    step: "1",
    title: "Tell us your idea",
    description: "Where, when and how many people.",
  },
  {
    step: "2",
    title: "Get your plan",
    description: "A day by day route with a clear price.",
  },
  {
    step: "3",
    title: "Change anything",
    description: "We adjust it until it feels right.",
  },
  {
    step: "4",
    title: "Go and enjoy",
    description: "We stay on WhatsApp the whole way.",
  },
] as const;

export function TrustAndClosingSections({
  testimonials,
  sampleTestimonialIds = [],
  faqs,
}: TrustAndClosingSectionsProps) {
  const sampleIdSet = new Set(sampleTestimonialIds);
  const visibleTestimonials = testimonials.slice(0, 4);
  const allShownAreSamples =
    visibleTestimonials.length > 0 &&
    visibleTestimonials.every((item) => sampleIdSet.has(item.id));

  return (
    <>
      {/* Your trip in 4 easy steps — Sage #DCE6DF */}
      <section className="border-y border-[#C9D6CE] bg-[#DCE6DF] py-20 lg:py-24">
        <div className="section-container">
          <SectionHeading
            title={
              <>
                Your trip in 4 <em className="italic">easy</em> steps
              </>
            }
            align="center"
          />

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#C9D6CE] bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B3B2E] font-sans text-[16px] font-bold text-[#F7F5E9]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-sans text-[22px] font-bold leading-snug text-[#0B3B2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#14231C]/80">
                  {item.description}
                </p>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Traveller Stories — Cream #F7F5E9 */}
      <section className="bg-[#F7F5E9] py-20 lg:py-24">
        <div className="section-container">
          <SectionHeading
            title={
              allShownAreSamples ? (
                <>
                  Sample traveller <em className="italic">stories</em>
                </>
              ) : (
                <>
                  Traveller <em className="italic">stories</em>
                </>
              )
            }
            subtitle={
              allShownAreSamples
                ? "Preview layout using sample stories during pre-launch staging. Verified client reviews will appear here after launch."
                : "Approved reviews from elsewhere travellers."
            }
            actionHref="/contact#feedback"
            actionLabel="Share your review"
          />
          {visibleTestimonials.length === 0 ? (
            <p className="mt-10 text-[15px] text-[#14231C]/75">
              Verified traveller reviews will appear here once published.
            </p>
          ) : (
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {visibleTestimonials.map((t) => {
                const isSample = sampleIdSet.has(t.id);
                return (
                  <blockquote
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#C9D6CE] bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="flex gap-1 text-[#0B3B2E]"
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
                          <span className="rounded-full bg-[#DCE6DF] px-2.5 py-0.5 text-xs font-medium text-[#0B3B2E]">
                            Sample
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-[15px] leading-relaxed text-[#14231C]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-6 border-t border-[#DCE6DF] pt-4">
                      <p className="text-[15px] font-bold text-[#0B3B2E]">
                        {t.customer_name}
                      </p>
                      <p className="text-[14px] text-[#14231C]/70">
                        {t.origin_country} · {t.trip_type}
                      </p>
                    </footer>
                  </blockquote>
                );
              })}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* Good questions (FAQ) — Sage #DCE6DF */}
      <section className="border-t border-[#C9D6CE] bg-[#DCE6DF] py-20 lg:py-24">
        <div className="section-container max-w-4xl">
          <SectionHeading
            title={
              <>
                Good <em className="italic">questions</em>
              </>
            }
            subtitle="Clear answers about holidays, Sri Lanka travel seasons, visa help, and private vehicles."
            align="center"
          />
          {faqs.length === 0 ? (
            <p className="mt-10 text-center text-[15px] text-[#14231C]/75">
              Frequently asked questions are being updated. Contact our travel
              desk directly with any question.
            </p>
          ) : (
            <FaqAccordion faqs={faqs} />
          )}
        </div>
      </section>

      {/* Signature Closing CTA Band — Forest green #0B3B2E */}
      <section className="bg-[#0B3B2E] py-20 text-[#F7F5E9] lg:py-24">
        <div className="section-container">
          <ScrollReveal className="flex flex-col items-center text-center">
            <h2 className="font-display text-[44px] font-normal leading-[1.04] tracking-[-0.015em] text-[#F7F5E9] sm:text-[64px] lg:text-[76px]">
              So, <em className="italic text-[#E3B85C]">where else?</em>
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#F7F5E9]/85 sm:text-[19px]">
              Tell us your idea and we will plan the rest.
            </p>
            <div className="mt-8">
              <Link href="/customise-trip" className="btn-special">
                Plan my trip
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
