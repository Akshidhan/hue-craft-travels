"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, Send, X } from "lucide-react";
import { SettleIn } from "@/components/motion/MotionPrimitives";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { EnquiryType } from "@/types/domain";

interface QuickEnquiryModalProps {
  open: boolean;
  onClose: () => void;
  enquiryType: EnquiryType;
  subjectTitle: string;
  sourcePage: string;
  defaultCurrency?: "USD" | "LKR";
  extraDetails?: Record<string, unknown>;
}

export function QuickEnquiryModal({
  open,
  onClose,
  enquiryType,
  subjectTitle,
  sourcePage,
  defaultCurrency,
  extraDetails = {},
}: QuickEnquiryModalProps) {
  const { currency } = useCurrency();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();

  function handleResetAndClose() {
    mutation.reset();
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        mutation.reset();
        onClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, mutation]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: enquiryType,
      full_name: fullName,
      email,
      phone,
      preferred_currency: currency || defaultCurrency || "USD",
      source_page: sourcePage,
      website,
      form_loaded_at: loadedAt,
      details: {
        subject: subjectTitle,
        preferred_date: travelDate,
        travellers: Number(travellers) || 1,
        notes,
        ...extraDetails,
      },
    });
  }

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${subjectTitle}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="modal-panel-enter relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#C9D6CE] bg-[#F7F5E9] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close enquiry dialog"
          className="press-feedback absolute right-5 top-5 inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[#C9D6CE] bg-white p-2 text-[#14231C] hover:border-[#0B3B2E] hover:text-[#0B3B2E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {mutation.isSuccess ? (
          <SettleIn scale={0.97} className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE6DF] text-[#0B3B2E]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="mt-4 text-[14px] font-medium text-[#0B3B2E]">
              Enquiry registered
            </p>
            <h3 className="tabular-nums mt-1 font-sans text-[28px] font-bold text-[#0B3B2E]">
              Ref: {mutation.data.bookingRef}
            </h3>
            <p className="mt-3 text-[15px] text-[#14231C]/80">
              {mutation.data.message}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.brandName}, my enquiry reference is ${mutation.data.bookingRef} regarding: ${subjectTitle}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-main"
              >
                <MessageCircle className="h-4 w-4 text-[#E3B85C]" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn-quiet bg-white"
              >
                Done
              </button>
            </div>
          </SettleIn>
        ) : (
          <>
            <p className="text-[14px] font-medium text-[#0B3B2E]">
              Direct travel desk enquiry
            </p>
            <h3 className="mt-1 pr-10 font-sans text-[22px] font-bold leading-snug text-[#0B3B2E]">
              {subjectTitle}
            </h3>
            <p className="mt-1.5 text-[14px] text-[#14231C]/75">
              Tell us your dates and group size to receive a day-by-day route
              and clear price.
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
                <label
                  htmlFor="qem-full-name"
                  className="block text-[14px] font-semibold text-[#14231C]"
                >
                  Full Name *
                </label>
                <input
                  id="qem-full-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qem-email"
                    className="block text-[14px] font-semibold text-[#14231C]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="qem-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qem-phone"
                    className="block text-[14px] font-semibold text-[#14231C]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="qem-phone"
                    required
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qem-date"
                    className="block text-[14px] font-semibold text-[#14231C]"
                  >
                    Preferred Travel Date
                  </label>
                  <input
                    id="qem-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qem-travellers"
                    className="block text-[14px] font-semibold text-[#14231C]"
                  >
                    Travellers
                  </label>
                  <input
                    id="qem-travellers"
                    type="number"
                    min={1}
                    max={100}
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="tabular-nums mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="qem-notes"
                  className="block text-[14px] font-semibold text-[#14231C]"
                >
                  Special Requests / Preferences
                </label>
                <textarea
                  id="qem-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Room preferences, departure city, driver option, or dietary needs..."
                  className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                />
              </div>

              {mutation.isError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800"
                >
                  {mutation.error.message}
                </p>
              )}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn-main w-full disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#E3B85C]" aria-hidden="true" />
                {mutation.isPending ? "Submitting enquiry..." : "Submit enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
