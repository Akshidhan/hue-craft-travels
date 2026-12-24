"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CheckSquare,
  Clock,
  ExternalLink,
  Landmark,
  MessageCircle,
  Send,
  ShieldCheck,
  Square,
} from "lucide-react";
import {
  HeroChoreography,
  SettleIn,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { safeExternalHref } from "@/lib/validation/admin";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { VisaCountry } from "@/types/domain";

export function VisaCountryDetailClient({ country }: { country: VisaCountry }) {
  const { currency } = useCurrency();
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [visaCategory, setVisaCategory] = useState(
    country.supported_categories[0] || "Tourist Visa Assistance"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();

  function toggleDoc(idx: number) {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: "visa",
      full_name: fullName,
      email,
      phone,
      preferred_currency: currency,
      source_page: `/visa-services/${country.slug}`,
      website,
      form_loaded_at: loadedAt,
      details: {
        country: country.country_name,
        region: country.region,
        visa_category: visaCategory,
        intended_travel_date: travelDate,
        notes,
      },
    });
  }

  return (
    <>
      {/* Hero */}
      <HeroChoreography>
        <section className="bg-[#0B3B2E] py-16 text-[#F7F5E9]">
          <div className="section-container">
            <Link
              data-hero-support
              href="/visa-services"
              className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-[#E3B85C] transition-colors hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All 22 visa countries
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span
                data-hero-support
                className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E3B85C]/40 bg-[#072B21] text-lg font-bold tracking-wider text-[#E3B85C]"
              >
                {country.flag_code}
              </span>
              <div>
                <p
                  data-hero-support
                  className="text-[14px] font-medium text-[#E3B85C]"
                >
                  {country.region} visa guide
                </p>
                <h1
                  data-hero-lead
                  className="font-display text-[44px] font-normal leading-[1.05] sm:text-[60px]"
                >
                  {country.country_name}{" "}
                  <em className="italic text-[#E3B85C]">visa help</em>
                </h1>
              </div>
            </div>

            <div
              data-hero-actions
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <a
                href={safeExternalHref(country.official_website_url, "/visa-services")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-special !px-6 !py-3 text-[15px]"
              >
                Official immigration website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-[14px] text-[#F7F5E9]/75">
                Source: Official embassy / immigration portal · Last checked: 24 December 2026
              </span>
            </div>
          </div>
        </section>
      </HeroChoreography>

      <div className="section-container py-14">
        {/* Mandatory Legal Compliance Banner */}
        <div className="mb-10 flex items-start gap-3.5 rounded-2xl border border-[#C9D6CE] bg-[#DCE6DF]/70 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3B2E]" />
          <p className="text-[14px] leading-relaxed text-[#14231C]/85">
            <strong className="text-[#0B3B2E]">Please note:</strong>{" "}
            {siteConfig.legal.visaDisclaimer}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 7 cols */}
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h2 className="font-display text-[32px] font-normal text-[#0B3B2E]">
                General visa information
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#14231C]/85">
                {country.overview}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {country.supported_categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-[#DCE6DF] px-3.5 py-1 text-[13px] font-medium text-[#0B3B2E]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </section>

            <StaggerGrid className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#C9D6CE] bg-white p-5">
                <Landmark className="h-5 w-5 text-[#0B3B2E]" aria-hidden="true" />
                <h3 className="mt-2.5 font-sans text-[16px] font-bold text-[#0B3B2E]">
                  Published gov. fees
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#14231C]/80">
                  {country.government_fees_info}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C9D6CE] bg-white p-5">
                <CalendarClock className="h-5 w-5 text-[#0B3B2E]" aria-hidden="true" />
                <h3 className="mt-2.5 font-sans text-[16px] font-bold text-[#0B3B2E]">
                  Appointment info
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#14231C]/80">
                  {country.appointment_info}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C9D6CE] bg-white p-5">
                <Clock className="h-5 w-5 text-[#0B3B2E]" aria-hidden="true" />
                <h3 className="mt-2.5 font-sans text-[16px] font-bold text-[#0B3B2E]">
                  Processing time
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#14231C]/80">
                  {country.processing_time_info}
                </p>
              </div>
            </StaggerGrid>

            <section className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <h2 className="font-display text-[32px] font-normal text-[#0B3B2E]">
                Application process
              </h2>
              <ol className="mt-5 space-y-4">
                {country.application_process.map((step) => (
                  <li key={step.step} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B3B2E] text-xs font-bold text-[#E3B85C]">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-sans text-[17px] font-bold text-[#0B3B2E]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#14231C]/80">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[32px] font-normal text-[#0B3B2E]">
                  Document checklist
                </h2>
                <span className="rounded-full bg-[#DCE6DF] px-3.5 py-1 text-[13px] font-semibold text-[#0B3B2E]">
                  {Object.values(checkedDocs).filter(Boolean).length} /{" "}
                  {country.document_checklist.length} ready
                </span>
              </div>
              <p className="mt-1 text-[14px] text-[#14231C]/75">
                Tick off items as you prepare your file for our document check.
              </p>
              <ul className="mt-4 space-y-2.5">
                {country.document_checklist.map((doc, idx) => {
                  const done = Boolean(checkedDocs[idx]);
                  return (
                    <li key={doc}>
                      <button
                        type="button"
                        onClick={() => toggleDoc(idx)}
                        className="flex w-full items-start gap-3 rounded-xl border border-[#DCE6DF] bg-[#F7F5E9]/70 p-3.5 text-left text-[14px] transition-colors hover:border-[#0B3B2E]"
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2E]" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#14231C]/60" />
                        )}
                        <span
                          className={
                            done
                              ? "text-[#14231C]/55 line-through"
                              : "text-[#14231C]"
                          }
                        >
                          {doc}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {country.faqs.length > 0 && (
              <section className="rounded-2xl border border-[#C9D6CE] bg-white p-6">
                <h2 className="font-display text-[32px] font-normal text-[#0B3B2E]">
                  Good questions — {country.country_name}
                </h2>
                <div className="mt-4 space-y-4">
                  {country.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-[#F7F5E9] p-4"
                    >
                      <h3 className="font-sans text-[16px] font-bold text-[#0B3B2E]">
                        {faq.question}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#14231C]/80">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right 5 cols: Dedicated Visa Enquiry Form */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#C9D6CE] bg-white p-6 shadow-lg sm:p-8">
              {mutation.isSuccess ? (
                <SettleIn scale={0.97} className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B2E]" aria-hidden="true" />
                  <p className="mt-3 text-[14px] font-medium text-[#0B3B2E]">
                    Visa enquiry registered
                  </p>
                  <h2 className="mt-1 font-display text-[36px] font-normal text-[#0B3B2E]">
                    {mutation.data.bookingRef}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#14231C]/80">
                    {mutation.data.message}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.brandName} Visa Desk, my reference is ${mutation.data.bookingRef} for ${country.country_name} (${visaCategory}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-main mt-6"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E3B85C]" aria-hidden="true" />
                    Message visa desk on WhatsApp
                  </a>
                </SettleIn>
              ) : (
                <>
                  <p className="text-[14px] font-medium text-[#0B3B2E]">
                    Visa assistance form
                  </p>
                  <h2 className="mt-1 font-display text-[32px] font-normal leading-tight text-[#0B3B2E]">
                    Enquire for {country.country_name} visa
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#14231C]/75">
                    Speak with our visa guidance team for document checks and
                    application preparation.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div>
                      <label className="block text-[14px] font-semibold text-[#14231C]">
                        Visa Category *
                      </label>
                      <select
                        value={visaCategory}
                        onChange={(e) => setVisaCategory(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      >
                        {country.supported_categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[14px] font-semibold text-[#14231C]">
                        Full Name *
                      </label>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="As per passport"
                        className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-[14px] font-semibold text-[#14231C]">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-semibold text-[#14231C]">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+94 77 123 4567"
                          className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[14px] font-semibold text-[#14231C]">
                        Intended Travel Date
                      </label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[14px] font-semibold text-[#14231C]">
                        Additional Context
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Number of applicants, prior travel history, or questions..."
                        className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    {mutation.isError && (
                      <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                        {mutation.error.message}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="btn-main w-full disabled:opacity-60"
                    >
                      <Send className="h-4 w-4 text-[#E3B85C]" />
                      {mutation.isPending
                        ? "Submitting..."
                        : "Submit visa enquiry"}
                    </button>

                    <p className="text-[12px] leading-relaxed text-[#14231C]/70">
                      By submitting, you acknowledge that visa approval is
                      solely decided by {country.country_name}&apos;s
                      immigration authorities.
                    </p>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
