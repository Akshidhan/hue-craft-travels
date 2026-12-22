"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, Send, X } from "lucide-react";
import { SettleIn } from "@/components/motion/MotionPrimitives";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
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
  defaultCurrency = "USD",
  extraDetails = {},
}: QuickEnquiryModalProps) {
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
      preferred_currency: defaultCurrency,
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
      <div className="modal-panel-enter relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E3D9C8] bg-[#FAF7F2] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close enquiry dialog"
          className="press-feedback absolute right-5 top-5 inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[#8D8679] bg-white p-2 text-[#4E5D57] hover:text-[#0B3B2E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {mutation.isSuccess ? (
          <SettleIn scale={0.97} className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F0EC] text-[#0B3B2E]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm font-medium text-[#73531C]">
              Enquiry Registered
            </p>
            <h3 className="tabular-nums mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
              Ref: {mutation.data.bookingRef}
            </h3>
            <p className="mt-3 text-sm text-[#4E5D57]">
              {mutation.data.message}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(
                  `Hello Hue Craft, my enquiry reference is ${mutation.data.bookingRef} regarding: ${subjectTitle}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="press-feedback min-h-11 rounded-full border border-[#0B3B2E]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] hover:bg-[#FAF7F2]"
              >
                Done
              </button>
            </div>
          </SettleIn>
        ) : (
          <>
            <p className="text-sm font-medium text-[#73531C]">
              Direct Travel Desk Enquiry
            </p>
            <h3 className="mt-1 pr-10 font-display text-2xl font-semibold text-[#0B3B2E] sm:text-3xl">
              {subjectTitle}
            </h3>
            <p className="mt-1.5 text-xs text-[#4E5D57]">
              Submit your request to receive a personalised itinerary &amp;
              quotation with a unique reference number.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Honeypot */}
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
                  className="block text-xs font-semibold text-[#17211E]"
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
                  className="mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qem-email"
                    className="block text-xs font-semibold text-[#17211E]"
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
                    className="mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qem-phone"
                    className="block text-xs font-semibold text-[#17211E]"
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
                    className="mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qem-date"
                    className="block text-xs font-semibold text-[#17211E]"
                  >
                    Preferred Travel Date
                  </label>
                  <input
                    id="qem-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qem-travellers"
                    className="block text-xs font-semibold text-[#17211E]"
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
                    className="tabular-nums mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="qem-notes"
                  className="block text-xs font-semibold text-[#17211E]"
                >
                  Special Requests / Preferences
                </label>
                <textarea
                  id="qem-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Room preferences, departure city, driver option, or dietary needs..."
                  className="mt-1 w-full rounded-xl border border-[#8D8679] bg-white px-3.5 py-2.5 text-base focus:border-[#0B3B2E] sm:text-sm"
                />
              </div>

              {mutation.isError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {mutation.error.message}
                </p>
              )}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="press-feedback flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442] disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#E0B764]" aria-hidden="true" />
                {mutation.isPending ? "Submitting Enquiry..." : "Submit Enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
