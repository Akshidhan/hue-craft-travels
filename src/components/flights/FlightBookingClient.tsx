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
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FlightBookingClient() {
  const searchParams = useSearchParams();
  const { currency } = useCurrency();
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
      preferred_currency: currency,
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
          <div className="rounded-3xl border border-sage-border bg-white p-6 shadow-md sm:p-10">
            {mutation.isSuccess ? (
              <SettleIn scale={0.97} className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-forest" />
                <p className="mt-4 text-sm font-medium text-forest">
                  Sent to ticketing team
                </p>
                <h2 className="mt-1 font-display text-4xl font-normal text-forest">
                  Ref: {mutation.data.bookingRef}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-body-sm text-ink/80">
                  {mutation.data.message}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.brandName} Ticketing Desk, my flight enquiry reference is ${mutation.data.bookingRef} (${departureCity} to ${destinationCity}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-main"
                  >
                    <MessageCircle className="h-4 w-4 text-sun-gold" />
                    Fast-track on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => mutation.reset()}
                    className="btn-quiet"
                  >
                    Submit another request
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

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage pb-5">
                  <div>
                    <h2 className="font-display text-heading font-normal leading-tight text-forest">
                      Flight enquiry form
                    </h2>
                    <p className="mt-1 text-sm text-ink/75">
                      Submit your route for best-available fares, multi-city
                      routing, and baggage-verified options.
                    </p>
                  </div>
                  <div className="inline-flex rounded-full border border-sage-border bg-sage p-1 text-sm">
                    <button
                      type="button"
                      onClick={() => setJourneyType("return")}
                      className={`press-feedback min-h-10 rounded-full px-4 py-2 font-semibold ${
                        journeyType === "return"
                          ? "bg-forest text-cream"
                          : "text-ink/80"
                      }`}
                    >
                      Return
                    </button>
                    <button
                      type="button"
                      onClick={() => setJourneyType("one-way")}
                      className={`press-feedback min-h-10 rounded-full px-4 py-2 font-semibold ${
                        journeyType === "one-way"
                          ? "bg-forest text-cream"
                          : "text-ink/80"
                      }`}
                    >
                      One-way
                    </button>
                  </div>
                </div>

                {/* Cities & Dates */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Departure City / Airport *
                    </label>
                    <input
                      required
                      value={departureCity}
                      onChange={(e) => setDepartureCity(e.target.value)}
                      placeholder="e.g., Colombo (CMB)"
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Destination City / Airport *
                    </label>
                    <input
                      required
                      value={destinationCity}
                      onChange={(e) => setDestinationCity(e.target.value)}
                      placeholder="e.g., Tokyo (NRT), London (LHR), Dubai (DXB)"
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Departure Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                  {journeyType === "return" && (
                    <div>
                      <label className="block text-sm font-semibold text-ink">
                        Return Date *
                      </label>
                      <input
                        required
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                      />
                    </div>
                  )}
                </div>

                {/* Passengers, Class & Preferred Airline */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Adults (12+)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Children (2–11)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Infants (&lt;2)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={infants}
                      onChange={(e) => setInfants(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Travel Class
                    </label>
                    <select
                      value={travelClass}
                      onChange={(e) => setTravelClass(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    >
                      <option value="Economy">Economy</option>
                      <option value="Premium Economy">Premium Economy</option>
                      <option value="Business">Business Class</option>
                      <option value="First">First Class</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink">
                      Preferred Airline (Optional)
                    </label>
                    <input
                      value={preferredAirline}
                      onChange={(e) => setPreferredAirline(e.target.value)}
                      placeholder="e.g., SriLankan, Emirates, Qatar, Singapore Airlines"
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                {/* Contact Details */}
                <div className="border-t border-sage pt-5">
                  <h3 className="font-sans text-lg font-bold text-forest">
                    Passenger contact details
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-sm font-semibold text-ink">
                        Full Name *
                      </label>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-ink">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-ink">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 77 123 4567"
                        className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-ink">
                      Routing, Baggage or Visa Notes
                    </label>
                    <input
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Flexible dates +/- 3 days, extra baggage, student fare, or stopover request..."
                      className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                {mutation.isError && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                    {mutation.error.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="btn-main disabled:opacity-60"
                >
                  <Send className="h-4 w-4 text-sun-gold" />
                  {mutation.isPending
                    ? "Sending to ticketing desk..."
                    : "Send flight enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right info panel */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-3xl bg-forest p-7 text-cream">
            <Plane className="h-7 w-7 text-sun-gold" />
            <h2 className="mt-4 font-display text-heading-sm font-normal leading-tight">
              Why book with our <em className="italic text-sun-gold">desk?</em>
            </h2>
            <ul className="mt-4 space-y-3 text-body-sm leading-relaxed text-cream/85">
              <li>✓ Access to student, family, corporate &amp; multi-city fares</li>
              <li>✓ Clear baggage allowance &amp; transit-visa checks before ticketing</li>
              <li>✓ Verifiable flight reservations for embassy visa files</li>
              <li>✓ Real human support for date changes &amp; disruptions</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-sage-border bg-white p-6 text-sm leading-relaxed text-ink/80">
            <div className="flex items-center gap-2 font-bold text-forest">
              <ShieldCheck className="h-4 w-4 text-forest" />
              One team, one reference
            </div>
            <p className="mt-2">
              Every flight enquiry receives an instant reference number
              (`EW-YYYY-XXXX`) and links directly with your tours, stays, or
              visa file.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
