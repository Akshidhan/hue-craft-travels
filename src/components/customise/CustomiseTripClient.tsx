"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  MessageCircle,
  Send,
} from "lucide-react";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const STEPS = [
  "Route & Dates",
  "Stay & Transport",
  "Activities & Style",
  "Your Details",
] as const;

const ACCOMMODATION_OPTIONS = [
  "5-Star Luxury Hotels & Resorts",
  "Boutique Hotels & Heritage Bungalows",
  "Private Pool Villas",
  "4-Star Comfort Resorts",
  "Guest Houses & Rural Homestays",
  "Smart Budget Accommodation",
];

const TRANSPORT_OPTIONS = [
  "Private Chauffeur Sedan / Hybrid Car",
  "Private 4WD SUV (Prado / Fortuner)",
  "Private Toyota KDH High-Roof Van",
  "Luxury Mercedes / Executive Car",
  "Group Minibus / Coach",
  "Private Vehicle + Scenic Hill Train",
  "International Flights + Rail Passes",
];

const ACTIVITY_OPTIONS = [
  "Cultural & UNESCO Heritage",
  "Wildlife & Leopard Safaris",
  "Beaches & Whale Watching",
  "Tea Plantations & Highlands",
  "Village Life & Cooking Classes",
  "Cinnamon & Spice Estates",
  "Ayurveda & Holistic Wellness",
  "Hiking, Trekking & Adventure",
  "Wildlife & Nature Photography",
  "Honeymoon & Candlelit Dining",
  "City Shopping & Theme Parks",
  "Family & Kid-Friendly Fun",
];

export function CustomiseTripClient() {
  const searchParams = useSearchParams();
  const refPackage = searchParams.get("ref") || "";

  const [step, setStep] = useState(0);
  const [tripScope, setTripScope] = useState<
    "Sri Lanka Inbound" | "International Holiday" | "Sri Lanka Domestic (LKR)"
  >("Sri Lanka Inbound");
  const [destination, setDestination] = useState(
    refPackage ? `Inspired by: ${refPackage}` : ""
  );
  const [startingLocation, setStartingLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [currency, setCurrency] = useState<"USD" | "LKR">("USD");
  const [budget, setBudget] = useState("");
  const [accommodation, setAccommodation] = useState(ACCOMMODATION_OPTIONS[1]);
  const [transport, setTransport] = useState(TRANSPORT_OPTIONS[2]);
  const [activities, setActivities] = useState<string[]>([
    "Cultural & UNESCO Heritage",
    "Tea Plantations & Highlands",
  ]);
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nationality, setNationality] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();

  function toggleActivity(act: string) {
    setActivities((prev) =>
      prev.includes(act) ? prev.filter((a) => a !== act) : [...prev, act]
    );
  }

  function handleScopeChange(
    next:
      | "Sri Lanka Inbound"
      | "International Holiday"
      | "Sri Lanka Domestic (LKR)"
  ) {
    setTripScope(next);
    if (next === "Sri Lanka Domestic (LKR)") setCurrency("LKR");
    else setCurrency("USD");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: "custom_trip",
      full_name: fullName,
      email,
      phone,
      nationality,
      preferred_currency: currency,
      source_page: "/customise-trip",
      website,
      form_loaded_at: loadedAt,
      details: {
        trip_scope: tripScope,
        destination,
        starting_location: startingLocation,
        travel_dates: { start: startDate, end: endDate },
        travellers: Number(travellers) || 2,
        budget: budget ? `${currency} ${budget}` : "Flexible / Open",
        accommodation_preference: accommodation,
        transport_preference: transport,
        preferred_activities: activities,
        special_requirements: specialRequirements,
      },
    });
  }

  return (
    <div className="section-container py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main 4-Step Wizard */}
        <div className="lg:col-span-8">
          <div className="rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-lg sm:p-10">
            {mutation.isSuccess ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F0EC] text-[#0B3B2E]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
                  Bespoke Trip Request Received
                </p>
                <h2 className="mt-1 font-display text-4xl font-semibold text-[#0B3B2E]">
                  Booking Ref: {mutation.data.bookingRef}
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4E5D57]">
                  {mutation.data.message}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Hue Craft, my Customise Your Trip reference is ${mutation.data.bookingRef}. Scope: ${tripScope}, Destination: ${destination}, Travellers: ${travellers}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Share Brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      mutation.reset();
                      setStep(0);
                    }}
                    className="rounded-full border border-[#0B3B2E]/20 px-6 py-3 text-sm font-semibold text-[#0B3B2E]"
                  >
                    Design Another Trip
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Progress Stepper */}
                <div className="mb-8 grid grid-cols-4 gap-2">
                  {STEPS.map((label, idx) => {
                    const active = idx === step;
                    const done = idx < step;
                    return (
                      <button
                        type="button"
                        key={label}
                        onClick={() => idx <= step && setStep(idx)}
                        className="text-left"
                      >
                        <div
                          className={cn(
                            "h-1.5 w-full rounded-full transition",
                            done || active ? "bg-[#0B3B2E]" : "bg-[#E3D9C8]"
                          )}
                        />
                        <p
                          className={cn(
                            "mt-2 text-[11px] font-semibold",
                            active
                              ? "text-[#0B3B2E]"
                              : done
                                ? "text-[#C6973F]"
                                : "text-[#4E5D57]/60"
                          )}
                        >
                          {idx + 1}. {label}
                        </p>
                      </button>
                    );
                  })}
                </div>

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

                  {/* STEP 1: Route & Dates */}
                  {step === 0 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                          Where &amp; When Would You Like to Travel?
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Choose your journey type, destinations, departure
                          point, dates, and group size.
                        </p>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {(
                          [
                            "Sri Lanka Inbound",
                            "International Holiday",
                            "Sri Lanka Domestic (LKR)",
                          ] as const
                        ).map((scope) => (
                          <button
                            type="button"
                            key={scope}
                            onClick={() => handleScopeChange(scope)}
                            className={cn(
                              "rounded-xl border px-4 py-3 text-xs font-semibold transition",
                              tripScope === scope
                                ? "border-[#0B3B2E] bg-[#0B3B2E] text-white"
                                : "border-[#E3D9C8] bg-[#FAF7F2] text-[#0B3B2E] hover:border-[#C6973F]"
                            )}
                          >
                            {scope}
                          </button>
                        ))}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Destination(s) *
                          </label>
                          <input
                            required
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="e.g., Sigiriya, Ella & Galle OR Tokyo & Kyoto"
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Starting Location / Departure City *
                          </label>
                          <input
                            required
                            value={startingLocation}
                            onChange={(e) =>
                              setStartingLocation(e.target.value)
                            }
                            placeholder="e.g., London, Colombo, Sydney, BIA Airport"
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Preferred Start Date
                          </label>
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Preferred Return Date
                          </label>
                          <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Number of Travellers *
                          </label>
                          <input
                            required
                            type="number"
                            min={1}
                            max={150}
                            value={travellers}
                            onChange={(e) => setTravellers(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Budget, Accommodation & Transport */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                          Budget, Accommodation &amp; Transport Preferences
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Help us match the ideal hotel tier and vehicle comfort
                          to your trip.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Currency
                          </label>
                          <select
                            value={currency}
                            onChange={(e) =>
                              setCurrency(e.target.value as "USD" | "LKR")
                            }
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="LKR">Sri Lankan Rupees (LKR)</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-[#17211E]">
                            Estimated Total / Per-Person Budget
                          </label>
                          <input
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            placeholder={
                              currency === "LKR"
                                ? "e.g., 150,000 LKR total or flexible"
                                : "e.g., $2,500 per person or flexible"
                            }
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#17211E]">
                          Accommodation Preference
                        </label>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          {ACCOMMODATION_OPTIONS.map((opt) => (
                            <button
                              type="button"
                              key={opt}
                              onClick={() => setAccommodation(opt)}
                              className={cn(
                                "rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition",
                                accommodation === opt
                                  ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                                  : "border-[#E3D9C8] bg-white text-[#4E5D57] hover:border-[#C6973F]"
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#17211E]">
                          Transport Preference
                        </label>
                        <select
                          value={transport}
                          onChange={(e) => setTransport(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                        >
                          {TRANSPORT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Preferred Activities & Special Requirements */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                          Preferred Activities &amp; Special Touches
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Select all experiences that inspire you.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {ACTIVITY_OPTIONS.map((act) => {
                          const active = activities.includes(act);
                          return (
                            <button
                              type="button"
                              key={act}
                              onClick={() => toggleActivity(act)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition",
                                active
                                  ? "border-[#0B3B2E] bg-[#0B3B2E] text-white"
                                  : "border-[#E3D9C8] bg-[#FAF7F2] text-[#4E5D57] hover:border-[#C6973F]"
                              )}
                            >
                              {active && <Check className="h-3.5 w-3.5 text-[#E0B764]" />}
                              {act}
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#17211E]">
                          Special Requirements (Dietary, Celebrations, Mobility, Flights/Visas Needed)
                        </label>
                        <textarea
                          rows={4}
                          value={specialRequirements}
                          onChange={(e) =>
                            setSpecialRequirements(e.target.value)
                          }
                          placeholder="Honeymoon surprise, halal/vegetarian meals, travelling with infants or seniors, need international flights & visa assistance bundled..."
                          className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Contact Information */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                          Where Should We Send Your Custom Itinerary?
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Our travel team will review your request and prepare a
                          tailored day-by-day plan and transparent quotation.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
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
                            Country / Nationality
                          </label>
                          <input
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                            placeholder="e.g., Sri Lanka, United Kingdom, Germany"
                            className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B2E] focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {mutation.isError && (
                    <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                      {mutation.error.message}
                    </p>
                  )}

                  {/* Step Controls */}
                  <div className="flex items-center justify-between border-t border-[#F1EAE0] pt-6">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#E3D9C8] px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] transition hover:bg-[#FAF7F2]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        disabled={
                          step === 0 &&
                          (!destination.trim() || !startingLocation.trim())
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#125442] disabled:opacity-50"
                      >
                        Continue
                        <ArrowRight className="h-4 w-4 text-[#C6973F]" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C6973F] px-7 py-3.5 text-sm font-bold text-[#0B3B2E] shadow-md transition hover:bg-[#d8aa50] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        {mutation.isPending
                          ? "Creating Your Trip Brief..."
                          : "Submit Custom Trip Request"}
                      </button>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Sticky Live Trip Brief Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl bg-[#0B3B2E] p-7 text-[#FAF7F2] shadow-xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E0B764]">
              <Compass className="h-4 w-4" />
              Live Trip Brief
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold">
              Your Customised Plan
            </h3>

            <dl className="mt-5 space-y-3 border-t border-[#FAF7F2]/15 pt-5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Scope</dt>
                <dd className="font-semibold text-right">{tripScope}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Destination</dt>
                <dd className="font-semibold text-right">
                  {destination || "Not selected yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Starting From</dt>
                <dd className="font-semibold text-right">
                  {startingLocation || "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Dates</dt>
                <dd className="font-semibold text-right">
                  {startDate || "Flexible"}
                  {endDate ? ` → ${endDate}` : ""}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Travellers</dt>
                <dd className="font-semibold text-right">{travellers}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Budget</dt>
                <dd className="font-semibold text-right">
                  {budget ? `${currency} ${budget}` : `Flexible (${currency})`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Stay</dt>
                <dd className="font-semibold text-right">{accommodation}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/65">Transport</dt>
                <dd className="font-semibold text-right">{transport}</dd>
              </div>
            </dl>

            {activities.length > 0 && (
              <div className="mt-5 border-t border-[#FAF7F2]/15 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E0B764]">
                  Selected Activities ({activities.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-[#125442] px-2.5 py-0.5 text-[10px] text-[#FAF7F2]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
