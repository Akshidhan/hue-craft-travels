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
    <section className="bg-[#0B3B2E] py-16 text-[#F7F5E9] lg:py-20">
      <div className="section-container">
        <ScrollReveal className="rounded-3xl border border-[#F7F5E9]/15 bg-[#072B21] p-6 shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#E3B85C]">
                <PlaneTakeoff className="h-4 w-4" aria-hidden="true" />
                International flight desk
              </p>
              <h2 className="mt-1.5 font-display text-[34px] font-normal leading-[1.08] text-[#F7F5E9] sm:text-[44px] lg:text-[52px]">
                Airfares with <em className="italic text-[#E3B85C]">human</em>{" "}
                support
              </h2>
            </div>
            <div
              role="group"
              aria-label="Flight trip type"
              className="inline-flex rounded-full border border-[#F7F5E9]/20 bg-[#0B3B2E] p-1 text-sm"
            >
              <button
                type="button"
                aria-pressed={tripType === "return"}
                onClick={() => setTripType("return")}
                className={`press-feedback min-h-11 rounded-full px-5 py-2 font-semibold ${
                  tripType === "return"
                    ? "bg-[#C6923C] text-[#14231C]"
                    : "text-[#F7F5E9]/85 hover:text-white"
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
                    ? "bg-[#C6923C] text-[#14231C]"
                    : "text-[#F7F5E9]/85 hover:text-white"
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
                className="mb-1.5 block text-[14px] font-medium text-[#F7F5E9]/85"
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
                className="w-full rounded-xl border border-[#F7F5E9]/25 bg-[#0B3B2E] px-4 py-3 text-base text-[#F7F5E9] placeholder:text-[#F7F5E9]/55 focus:border-[#E3B85C]"
              />
            </div>
            <div>
              <label
                htmlFor="fb-to"
                className="mb-1.5 block text-[14px] font-medium text-[#F7F5E9]/85"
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
                className="w-full rounded-xl border border-[#F7F5E9]/25 bg-[#0B3B2E] px-4 py-3 text-base text-[#F7F5E9] placeholder:text-[#F7F5E9]/55 focus:border-[#E3B85C]"
              />
            </div>
            <div>
              <label
                htmlFor="fb-date"
                className="mb-1.5 block text-[14px] font-medium text-[#F7F5E9]/85"
              >
                Departure date
              </label>
              <input
                id="fb-date"
                name="departureDate"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full rounded-xl border border-[#F7F5E9]/30 bg-[#0B3B2E] px-4 py-3 text-base text-[#F7F5E9] [color-scheme:dark] focus:border-[#E3B85C]"
              />
            </div>
            <div>
              <label
                htmlFor="fb-class"
                className="mb-1.5 block text-[14px] font-medium text-[#F7F5E9]/85"
              >
                Cabin class
              </label>
              <select
                id="fb-class"
                name="travelClass"
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className="w-full rounded-xl border border-[#F7F5E9]/30 bg-[#0B3B2E] px-4 py-3 text-base text-[#F7F5E9] [color-scheme:dark] focus:border-[#E3B85C]"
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
