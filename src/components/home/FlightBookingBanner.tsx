"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, PlaneTakeoff } from "lucide-react";

export function FlightBookingBanner() {
  const router = useRouter();
  const [tripType, setTripType] = useState<"return" | "one-way">("return");
  const [from, setFrom] = useState("Colombo (CMB)");
  const [to, setTo] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [travelClass, setTravelClass] = useState("Economy");

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      tripType,
      from,
      to,
      departureDate,
      travelClass,
    });
    router.push(`/flights?${params.toString()}`);
  }

  return (
    <section className="bg-[#0B3B2E] py-16 text-[#FAF7F2]">
      <div className="section-container">
        <div className="rounded-3xl border border-[#C6973F]/30 bg-[#0F4939] p-6 shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E0B764]">
                <PlaneTakeoff className="h-4 w-4" />
                International Flight Booking Desk
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                Competitive Airfares With Human Ticketing Support
              </h2>
            </div>
            <div className="inline-flex rounded-full bg-[#082E24] p-1 text-xs">
              <button
                type="button"
                onClick={() => setTripType("return")}
                className={`rounded-full px-4 py-1.5 font-semibold transition ${
                  tripType === "return"
                    ? "bg-[#C6973F] text-[#0B3B2E]"
                    : "text-[#FAF7F2]/75"
                }`}
              >
                Return
              </button>
              <button
                type="button"
                onClick={() => setTripType("one-way")}
                className={`rounded-full px-4 py-1.5 font-semibold transition ${
                  tripType === "one-way"
                    ? "bg-[#C6973F] text-[#0B3B2E]"
                    : "text-[#FAF7F2]/75"
                }`}
              >
                One-Way
              </button>
            </div>
          </div>

          <form
            onSubmit={handleContinue}
            className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Departure city"
              className="rounded-xl border border-[#FAF7F2]/20 bg-[#082E24] px-4 py-3 text-sm text-white placeholder:text-[#FAF7F2]/50 focus:border-[#C6973F] focus:outline-none"
            />
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Destination (e.g., Tokyo, London)"
              className="rounded-xl border border-[#FAF7F2]/20 bg-[#082E24] px-4 py-3 text-sm text-white placeholder:text-[#FAF7F2]/50 focus:border-[#C6973F] focus:outline-none"
            />
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="rounded-xl border border-[#FAF7F2]/20 bg-[#082E24] px-4 py-3 text-sm text-white focus:border-[#C6973F] focus:outline-none"
            />
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              className="rounded-xl border border-[#FAF7F2]/20 bg-[#082E24] px-4 py-3 text-sm text-white focus:border-[#C6973F] focus:outline-none"
            >
              <option value="Economy">Economy Class</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business Class</option>
              <option value="First">First Class</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C6973F] px-5 py-3 text-sm font-bold text-[#0B3B2E] transition hover:bg-[#d8aa50]"
            >
              Request Fare Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
