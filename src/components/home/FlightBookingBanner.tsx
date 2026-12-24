"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PlaneTakeoff } from "lucide-react";
import { ScrollReveal } from "@/components/motion/MotionPrimitives";

export function FlightBookingBanner() {
  const router = useRouter();
  const [tripType, setTripType] = useState<"return" | "one-way">("return");
  const [from, setFrom] = useState("Colombo (CMB)");
  const [to, setTo] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [travelClass, setTravelClass] = useState("Economy");

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ tripType, travelClass });
    if (from.trim()) params.set("from", from.trim());
    if (to.trim()) params.set("to", to.trim());
    if (departureDate) params.set("departureDate", departureDate);
    router.push(`/flights?${params.toString()}`);
  }

  return (
    <section className="bg-forest py-16 text-cream lg:py-20">
      <div className="section-container">
        <ScrollReveal className="rounded-3xl border border-cream/15 bg-forest-deep p-6 shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-sun-gold">
                <PlaneTakeoff className="h-4 w-4" aria-hidden="true" />
                International flight desk
              </p>
              <h2 className="mt-1.5 font-display text-heading font-normal leading-heading text-cream sm:text-display-sm lg:text-display-md">
                Airfares with <em className="italic text-sun-gold">human</em>{" "}
                support
              </h2>
            </div>
            <div
              role="group"
              aria-label="Flight trip type"
              className="inline-flex rounded-full border border-cream/20 bg-forest p-1 text-sm"
            >
              <button
                type="button"
                aria-pressed={tripType === "return"}
                onClick={() => setTripType("return")}
                className={`press-feedback min-h-11 rounded-full px-5 py-2 font-semibold ${
                  tripType === "return"
                    ? "bg-gold text-ink"
                    : "text-cream/85 hover:text-white"
                }`}
              >
                Return
              </button>
              <button
                type="button"
                aria-pressed={tripType === "one-way"}
                onClick={() => setTripType("one-way")}
                className={`press-feedback min-h-11 rounded-full px-5 py-2 font-semibold ${
                  tripType === "one-way"
                    ? "bg-gold text-ink"
                    : "text-cream/85 hover:text-white"
                }`}
              >
                One-way
              </button>
            </div>
          </div>

          <form
            onSubmit={handleContinue}
            className="mt-7 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <div>
              <label
                htmlFor="fb-from"
                className="mb-1.5 block text-sm font-medium text-cream/85"
              >
                Departure city
              </label>
              <input
                id="fb-from"
                name="from"
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="Colombo (CMB)"
                className="w-full rounded-xl border border-cream/25 bg-forest px-4 py-3 text-base text-cream placeholder:text-cream/55 focus:border-sun-gold"
              />
            </div>
            <div>
              <label
                htmlFor="fb-to"
                className="mb-1.5 block text-sm font-medium text-cream/85"
              >
                Destination city
              </label>
              <input
                id="fb-to"
                name="to"
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="e.g., Tokyo, London"
                className="w-full rounded-xl border border-cream/25 bg-forest px-4 py-3 text-base text-cream placeholder:text-cream/55 focus:border-sun-gold"
              />
            </div>
            <div>
              <label
                htmlFor="fb-date"
                className="mb-1.5 block text-sm font-medium text-cream/85"
              >
                Departure date
              </label>
              <input
                id="fb-date"
                name="departureDate"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full rounded-xl border border-cream/30 bg-forest px-4 py-3 text-base text-cream scheme-dark focus:border-sun-gold"
              />
            </div>
            <div>
              <label
                htmlFor="fb-class"
                className="mb-1.5 block text-sm font-medium text-cream/85"
              >
                Cabin class
              </label>
              <select
                id="fb-class"
                name="travelClass"
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className="w-full rounded-xl border border-cream/30 bg-forest px-4 py-3 text-base text-cream scheme-dark focus:border-sun-gold"
              >
                <option value="Economy">Economy Class</option>
                <option value="Premium Economy">Premium Economy</option>
                <option value="Business">Business Class</option>
                <option value="First">First Class</option>
              </select>
            </div>
            <button type="submit" className="btn-special w-full">
              Request quote
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
