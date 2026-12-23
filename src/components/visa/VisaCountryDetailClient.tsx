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
  ShieldAlert,
  Square,
} from "lucide-react";
import {
  HeroChoreography,
  SettleIn,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { safeExternalHref } from "@/lib/validation/admin";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { VisaCountry } from "@/types/domain";

export function VisaCountryDetailClient({ country }: { country: VisaCountry }) {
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
        <section className="bg-[#0B3B2E] py-16 text-[#FAF7F2]">
          <div className="section-container">
            <Link
              data-hero-support
              href="/visa-services"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#E0B764] transition-colors hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All 22 Visa Countries
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span
                data-hero-support
                className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6973F]/40 bg-[#125442] text-lg font-bold tracking-wider text-[#E0B764]"
              >
                {country.flag_code}
              </span>
              <div>
                <p
                  data-hero-support
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E0B764]"
                >
                  {country.region} Visa Guide
                </p>
                <h1
                  data-hero-lead
                  className="font-display text-4xl font-semibold sm:text-5xl"
                >
                  {country.country_name} Visa Assistance
                </h1>
              </div>
            </div>

            <div
              data-hero-actions
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href={safeExternalHref(country.official_website_url, "/visa-services")}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C6973F] px-5 py-2.5 text-xs font-bold text-[#0B3B2E] hover:bg-[#d8aa50]"
              >
                Official Immigration Website
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#FAF7F2]/75">
                Source: Official Embassy / Immigration Portal
              </span>
            </div>
          </div>
        </section>
      </HeroChoreography>

      <div className="section-container py-14">
        {/* Mandatory Legal Compliance Banner */}
        <div className="mb-10 flex items-start gap-3.5 rounded-2xl border border-[#C6973F]/50 bg-[#FFFDF8] p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B45B3E]" />
          <p className="text-xs leading-relaxed text-[#4E5D57] sm:text-sm">
            <strong className="text-[#0B3B2E]">Compliance Notice:</strong>{" "}
            {siteConfig.legal.visaDisclaimer}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 7 cols: All required visa information blocks */}
          <div className="space-y-9 lg:col-span-7">
            {/* 1. General Visa Information */}
            <section className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
              <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                General Visa Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5D57]">
                {country.overview}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {country.supported_categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-[#E6F0EC] px-3 py-1 text-[11px] font-semibold text-[#0B3B2E]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </section>

            {/* 2. Official Fees, Appointment & Processing Cards */}
            <StaggerGrid className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <Landmark className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                  Published Gov. Fees
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                  {country.government_fees_info}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <CalendarClock className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                  Appointment Info
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                  {country.appointment_info}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E3D9C8] bg-white p-5">
                <Clock className="h-5 w-5 text-[#C6973F]" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#0B3B2E]">
                  Processing Time
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                  {country.processing_time_info}
                </p>
              </div>
            </StaggerGrid>

            {/* 3. Application Process */}
            <section className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
              <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                Application Process
              </h2>
              <ol className="mt-5 space-y-4">
                {country.application_process.map((step) => (
                  <li key={step.step} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B3B2E] text-xs font-bold text-[#E0B764]">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0B3B2E]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E5D57]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 4. Interactive Document Checklist */}
            <section className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  Document Checklist
                </h2>
                <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#4E5D57]">
                  {Object.values(checkedDocs).filter(Boolean).length} /{" "}
                  {country.document_checklist.length} Ready
                </span>
              </div>
              <p className="mt-1 text-xs text-[#4E5D57]">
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
                        className="flex w-full items-start gap-3 rounded-xl border border-[#F1EAE0] bg-[#FAF7F2]/60 p-3 text-left text-xs transition-colors hover:border-[#C6973F]"
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5D57]" />
                        )}
                        <span
                          className={
                            done
                              ? "text-[#4E5D57] line-through"
                              : "text-[#17211E]"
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

            {/* 5. Country FAQs */}
            {country.faqs.length > 0 && (
              <section className="rounded-2xl border border-[#E3D9C8] bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#0B3B2E]">
                  Frequently Asked Questions — {country.country_name}
                </h2>
                <div className="mt-4 space-y-4">
                  {country.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-[#FAF7F2] p-4"
                    >
                      <h3 className="text-sm font-semibold text-[#0B3B2E]">
                        {faq.question}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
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
            <div className="sticky top-28 rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-lg sm:p-8">
              {mutation.isSuccess ? (
                <SettleIn scale={0.97} className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B2E]" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
                    Visa Enquiry Registered
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
                    {mutation.data.bookingRef}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5D57]">
                    {mutation.data.message}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Hue Craft Visa Desk, my reference is ${mutation.data.bookingRef} for ${country.country_name} (${visaCategory}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-feedback mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Message Visa Desk on WhatsApp
                  </a>
                </SettleIn>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
                    Visa Assistance Form
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
                    Enquire for {country.country_name} Visa
                  </h2>
                  <p className="mt-1.5 text-xs text-[#4E5D57]">
                    Speak with our visa guidance team for document review and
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
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Visa Service Category *
                      </label>
                      <select
                        value={visaCategory}
                        onChange={(e) => setVisaCategory(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      >
                        {country.supported_categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Full Name *
                      </label>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="As per passport"
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#17211E]">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#17211E]">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+94 77 123 4567"
                          className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Intended Travel Date
                      </label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Additional Context
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Number of applicants, prior travel history, or questions..."
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>

                    {mutation.isError && (
                      <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {mutation.error.message}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="press-feedback flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4 text-[#C6973F]" />
                      {mutation.isPending
                        ? "Submitting..."
                        : "Submit Visa Enquiry"}
                    </button>

                    <p className="text-[11px] leading-relaxed text-[#4E5D57]">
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
