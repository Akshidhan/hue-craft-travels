"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { EnquiryType } from "@/types/domain";

const QUICK_TABS: Array<{ id: EnquiryType; label: string; placeholder: string }> = [
  { id: "general", label: "Holiday Enquiry", placeholder: "e.g., 7-day Sri Lanka tour or Japan family holiday" },
  { id: "visa", label: "Visa Support", placeholder: "e.g., UK Tourist Visa or Schengen France Visa" },
  { id: "flight", label: "Flight Tickets", placeholder: "e.g., Colombo (CMB) to London Return, 2 adults" },
  { id: "hotel", label: "Hotels & Villas", placeholder: "e.g., Boutique villa in Galle or 5-star Maldives resort" },
  { id: "vehicle", label: "Vehicle Rental", placeholder: "e.g., KDH Van with English-speaking driver for 5 days" },
];

export function QuickEnquirySection() {
  const [activeTab, setActiveTab] = useState<EnquiryType>("general");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();
  const currentTab = QUICK_TABS.find((t) => t.id === activeTab)!;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: activeTab,
      full_name: fullName,
      email,
      phone,
      source_page: "/#quick-enquiry",
      website,
      form_loaded_at: loadedAt,
      details: {
        destination_or_request: destination,
        preferred_date: travelDate,
        travellers: Number(travellers) || 1,
        notes,
      },
    });
  }

  return (
    <section id="quick-enquiry" className="bg-[#F1EAE0] py-16">
      <div className="section-container">
        <div className="overflow-hidden rounded-3xl border border-[#E3D9C8] bg-white shadow-lg">
          <div className="grid lg:grid-cols-12">
            {/* Left Info Band */}
            <div className="flex flex-col justify-between bg-[#0B3B2E] p-8 text-[#FAF7F2] lg:col-span-4 lg:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
                  Instant Travel Desk
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Start Your Travel Enquiry
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/80">
                  Tell us what you need — flights, visa document checking, a
                  custom Sri Lanka itinerary, hotel bookings, or a chauffeur
                  vehicle. Every request receives a unique reference number and
                  dedicated consultant.
                </p>
              </div>
              <div className="mt-8 space-y-2 border-t border-[#FAF7F2]/15 pt-6 text-xs text-[#FAF7F2]/75">
                <p>✓ Personalised itinerary &amp; transparent quotation</p>
                <p>✓ Connected directly to our central booking desk</p>
                <p>✓ Both USD &amp; LKR pricing available</p>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="p-6 sm:p-8 lg:col-span-8 lg:p-10">
              {mutation.isSuccess ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#0B3B2E]" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
                    Booking Reference Issued
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
                    {mutation.data.bookingRef}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#4E5D57]">
                    {mutation.data.message}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Hue Craft, my enquiry ref is ${mutation.data.bookingRef} (${currentTab.label}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        mutation.reset();
                        setDestination("");
                        setNotes("");
                      }}
                      className="rounded-full border border-[#0B3B2E]/20 px-5 py-2.5 text-sm font-semibold text-[#0B3B2E]"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "rounded-full px-4 py-2 text-xs font-semibold transition",
                          activeTab === tab.id
                            ? "bg-[#0B3B2E] text-[#FAF7F2]"
                            : "bg-[#FAF7F2] text-[#4E5D57] hover:bg-[#E6F0EC] hover:text-[#0B3B2E]"
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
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
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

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
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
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
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Destination / Service Detail *
                      </label>
                      <input
                        required
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder={currentTab.placeholder}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Preferred Travel Date
                      </label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Number of Travellers
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={travellers}
                        onChange={(e) => setTravellers(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Additional Notes
                      </label>
                      <input
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Budget preference, departure airport, hotel tier, or questions..."
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                      />
                    </div>

                    {mutation.isError && (
                      <div className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 sm:col-span-2">
                        {mutation.error.message}
                      </div>
                    )}

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#125442] disabled:opacity-60 sm:w-auto"
                      >
                        <Send className="h-4 w-4 text-[#C6973F]" />
                        {mutation.isPending
                          ? "Sending Enquiry..."
                          : `Submit ${currentTab.label}`}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
