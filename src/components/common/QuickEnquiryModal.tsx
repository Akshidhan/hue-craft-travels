"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send, X } from "lucide-react";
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

  function handleResetAndClose() {
    mutation.reset();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${subjectTitle}`}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E3D9C8] bg-[#FAF7F2] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close enquiry dialog"
          className="absolute right-5 top-5 rounded-full border border-[#E3D9C8] bg-white p-2 text-[#4E5D57] transition hover:text-[#0B3B2E]"
        >
          <X className="h-4 w-4" />
        </button>

        {mutation.isSuccess ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F0EC] text-[#0B3B2E]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
              Enquiry Registered
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
              Ref: {mutation.data.bookingRef}
            </h3>
            <p className="mt-3 text-sm text-[#4E5D57]">
              {mutation.data.message}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(
                  `Hello Hue Craft, my booking reference is ${mutation.data.bookingRef} regarding: ${subjectTitle}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Fast-Track on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full border border-[#0B3B2E]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3B2E]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
              Direct Travel Desk Enquiry
            </p>
            <h3 className="mt-1 pr-8 font-display text-2xl font-semibold text-[#0B3B2E] sm:text-3xl">
              {subjectTitle}
            </h3>
            <p className="mt-1.5 text-xs text-[#4E5D57]">
              Submit your request to receive a personalised itinerary &amp;
              quotation with a unique booking reference.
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
                <label className="block text-xs font-semibold text-[#17211E]">
                  Full Name *
                </label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#17211E]">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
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
                    className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#17211E]">
                    Preferred Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17211E]">
                    Travellers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Special Requests / Preferences
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Room preferences, departure city, driver option, or dietary needs..."
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E]"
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
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#125442] disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#C6973F]" />
                {mutation.isPending ? "Submitting Enquiry..." : "Submit Enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
