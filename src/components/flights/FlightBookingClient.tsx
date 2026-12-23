"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Plane,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SettleIn } from "@/components/motion/MotionPrimitives";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FlightBookingClient() {
  const searchParams = useSearchParams();
  const [journeyType, setJourneyType] = useState<"return" | "one-way">(
    searchParams.get("tripType") === "one-way" ? "one-way" : "return"
  );
  const [departureCity, setDepartureCity] = useState(
    searchParams.get("from") || "Colombo (CMB)"
  );
  const [destinationCity, setDestinationCity] = useState(
    searchParams.get("to") || ""
  );
  const [departureDate, setDepartureDate] = useState(
    searchParams.get("departureDate") || ""
  );
  const [returnDate, setReturnDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [infants, setInfants] = useState("0");
  const [travelClass, setTravelClass] = useState(
    searchParams.get("travelClass") || "Economy"
  );
  const [preferredAirline, setPreferredAirline] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: "flight",
      full_name: fullName,
      email,
      phone,
      source_page: "/flights",
      website,
      form_loaded_at: loadedAt,
      details: {
        journey_type: journeyType,
        departure_city: departureCity,
        destination_city: destinationCity,
        departure_date: departureDate,
        return_date: journeyType === "return" ? returnDate : null,
        passengers: {
          adults: Number(adults) || 1,
          children: Number(children) || 0,
          infants: Number(infants) || 0,
        },
        travel_class: travelClass,
        preferred_airline: preferredAirline || "No preference",
        notes,
      },
    });
  }

  return (
    <div className="section-container py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-md sm:p-10">
            {mutation.isSuccess ? (
              <SettleIn scale={0.97} className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-[#0B3B2E]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
                  Sent to Ticketing Team
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
                  Ref: {mutation.data.bookingRef}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-[#4E5D57]">
                  {mutation.data.message}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Hue Craft Ticketing Desk, my flight enquiry reference is ${mutation.data.bookingRef} (${departureCity} to ${destinationCity}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Fast-Track on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => mutation.reset()}
                    className="press-feedback rounded-full border border-[#0B3B2E]/20 px-5 py-2.5 text-sm font-semibold text-[#0B3B2E]"
                  >
                    Submit Another Flight Request
                  </button>
                </div>
              </SettleIn>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1EAE0] pb-5">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                      Flight Enquiry &amp; Ticketing Form
                    </h2>
                    <p className="mt-1 text-xs text-[#4E5D57]">
                      Submit your itinerary for best-available fares, multi-city
                      routing, and baggage-verified options.
                    </p>
                  </div>
                  <div className="inline-flex rounded-full border border-[#E3D9C8] bg-[#FAF7F2] p-1 text-xs">
                    <button
                      type="button"
                      onClick={() => setJourneyType("return")}
                      className={`press-feedback min-h-10 rounded-full px-4 py-2 font-semibold ${
                        journeyType === "return"
                          ? "bg-[#0B3B2E] text-white"
                          : "text-[#4E5D57]"
                      }`}
                    >
                      Return Journey
                    </button>
                    <button
                      type="button"
                      onClick={() => setJourneyType("one-way")}
                      className={`press-feedback min-h-10 rounded-full px-4 py-2 font-semibold ${
                        journeyType === "one-way"
                          ? "bg-[#0B3B2E] text-white"
                          : "text-[#4E5D57]"
                      }`}
                    >
                      One-Way
                    </button>
                  </div>
                </div>

                {/* Cities & Dates */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Departure City / Airport *
                    </label>
                    <input
                      required
                      value={departureCity}
                      onChange={(e) => setDepartureCity(e.target.value)}
                      placeholder="e.g., Colombo (CMB)"
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Destination City / Airport *
                    </label>
                    <input
                      required
                      value={destinationCity}
                      onChange={(e) => setDestinationCity(e.target.value)}
                      placeholder="e.g., Tokyo (NRT), London (LHR), Dubai (DXB)"
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Departure Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                  {journeyType === "return" && (
                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Return Date *
                      </label>
                      <input
                        required
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>
                  )}
                </div>

                {/* Passengers, Class & Preferred Airline */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Adults (12+)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Children (2–11)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Infants (&lt;2)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={infants}
                      onChange={(e) => setInfants(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Travel Class
                    </label>
                    <select
                      value={travelClass}
                      onChange={(e) => setTravelClass(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    >
                      <option value="Economy">Economy</option>
                      <option value="Premium Economy">Premium Economy</option>
                      <option value="Business">Business Class</option>
                      <option value="First">First Class</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Preferred Airline (Optional)
                    </label>
                    <input
                      value={preferredAirline}
                      onChange={(e) => setPreferredAirline(e.target.value)}
                      placeholder="e.g., SriLankan, Emirates, Qatar, Singapore Airlines"
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                {/* Contact Details */}
                <div className="border-t border-[#F1EAE0] pt-5">
                  <h3 className="text-sm font-bold text-[#0B3B2E]">
                    Passenger Contact Information
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#17211E]">
                        Full Name *
                      </label>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                      />
                    </div>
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
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-[#17211E]">
                      Routing / Baggage / Visa Notes
                    </label>
                    <input
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Flexible dates +/- 3 days, extra baggage, student fare, or stopover request..."
                      className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                {mutation.isError && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {mutation.error.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="press-feedback inline-flex items-center gap-2 rounded-full bg-[#0B3B2E] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442] disabled:opacity-60"
                >
                  <Send className="h-4 w-4 text-[#C6973F]" />
                  {mutation.isPending
                    ? "Sending to Ticketing Team..."
                    : "Send Flight Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right info panel */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-3xl bg-[#0B3B2E] p-7 text-[#FAF7F2]">
            <Plane className="h-7 w-7 text-[#E0B764]" />
            <h2 className="mt-4 font-display text-2xl font-semibold">
              Why Book With Our Ticketing Team?
            </h2>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#FAF7F2]/85">
              <li>✓ Direct access to student, family, corporate &amp; multi-city fares</li>
              <li>✓ Clear baggage allowance &amp; transit-visa verification before ticketing</li>
              <li>✓ Verifiable flight reservations for embassy visa files</li>
              <li>✓ Real human support for date changes &amp; flight disruptions</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E3D9C8] bg-white p-6 text-xs leading-relaxed text-[#4E5D57]">
            <div className="flex items-center gap-2 font-bold text-[#0B3B2E]">
              <ShieldCheck className="h-4 w-4 text-[#C6973F]" />
              GDS-Ready Platform Architecture
            </div>
            <p className="mt-2">
              Every request enters our central booking &amp; ticketing desk with
              an instant reference number, built on an architecture ready for
              live authorised GDS/airline API integration.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
