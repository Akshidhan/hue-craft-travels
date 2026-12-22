"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Compass,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  DirectionalSwap,
  SettleIn,
} from "@/components/motion/MotionPrimitives";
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
  const [stepDirection, setStepDirection] = useState<1 | -1>(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(0);
  const [stepErrors, setStepErrors] = useState<{
    destination?: string;
    startingLocation?: string;
    endDate?: string;
    travellers?: string;
  }>({});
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
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const hasNavigatedRef = useRef(false);

  const mutation = useSubmitEnquiryMutation();

  useEffect(() => {
    if (mutation.isSuccess) {
      confirmationRef.current?.focus();
    }
  }, [mutation.isSuccess]);

  useEffect(() => {
    if (hasNavigatedRef.current) {
      stepHeadingRef.current?.focus();
    }
  }, [step]);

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
    if (next === "Sri Lanka Domestic (LKR)") {
      setCurrency("LKR");
    } else {
      setCurrency("USD");
    }

    if (next === "International Holiday") {
      if (transport === TRANSPORT_OPTIONS[2]) {
        setTransport(TRANSPORT_OPTIONS[6]);
      }
      setActivities((prev) =>
        prev.filter((item) => item !== "Tea Plantations & Highlands")
      );
    } else if (transport === TRANSPORT_OPTIONS[6]) {
      setTransport(TRANSPORT_OPTIONS[2]);
    }
  }

  function validateStepZero(): boolean {
    const errors: {
      destination?: string;
      startingLocation?: string;
      endDate?: string;
      travellers?: string;
    } = {};

    if (!destination.trim()) {
      errors.destination = "Enter at least one destination you want to visit.";
    }
    if (!startingLocation.trim()) {
      errors.startingLocation =
        "Enter your departure city or arrival point (e.g., Colombo or BIA Airport).";
    }
    if (startDate && endDate && endDate < startDate) {
      errors.endDate = "Return date must be on or after your start date.";
    }
    const count = Number(travellers);
    if (!travellers.trim() || !Number.isInteger(count) || count < 1 || count > 150) {
      errors.travellers = "Enter between 1 and 150 travellers.";
    }

    setStepErrors(errors);
    if (errors.destination) {
      document.getElementById("ct-destination")?.focus();
      return false;
    }
    if (errors.startingLocation) {
      document.getElementById("ct-starting-location")?.focus();
      return false;
    }
    if (errors.endDate) {
      document.getElementById("ct-end-date")?.focus();
      return false;
    }
    if (errors.travellers) {
      document.getElementById("ct-travellers")?.focus();
      return false;
    }
    return true;
  }

  function advanceStep() {
    if (step === 0 && !validateStepZero()) return;
    setStepErrors({});
    hasNavigatedRef.current = true;
    const nextStep = Math.min(step + 1, STEPS.length - 1);
    setStepDirection(1);
    setStep(nextStep);
    setMaxVisitedStep((prev) => Math.max(prev, nextStep));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      advanceStep();
      return;
    }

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
          <div className="rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-md sm:p-10">
            <div aria-live="polite" className="sr-only">
              {mutation.isSuccess
                ? `Custom trip request received. Enquiry reference ${mutation.data.bookingRef}.`
                : ""}
            </div>
            {mutation.isSuccess ? (
              <SettleIn scale={0.97} className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F0EC] text-[#0B3B2E]">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-medium text-[#73531C]">
                  Bespoke Trip Request Received
                </p>
                <h2
                  ref={confirmationRef}
                  tabIndex={-1}
                  className="tabular-nums mt-1 font-display text-4xl font-semibold text-[#0B3B2E]"
                >
                  Enquiry Ref: {mutation.data.bookingRef}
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
                    className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Share Brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      mutation.reset();
                      setStepDirection(-1);
                      setStep(0);
                      setMaxVisitedStep(0);
                    }}
                    className="press-feedback min-h-11 rounded-full border border-[#0B3B2E]/35 px-6 py-3 text-sm font-semibold text-[#0B3B2E] hover:bg-[#FAF7F2]"
                  >
                    Design Another Trip
                  </button>
                </div>
              </SettleIn>
            ) : (
              <>
                {/* Progress Stepper */}
                <nav
                  aria-label="Trip customiser steps"
                  className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {STEPS.map((label, idx) => {
                    const active = idx === step;
                    const done = idx < step;
                    const locked = idx > maxVisitedStep;
                    return (
                      <button
                        type="button"
                        key={label}
                        disabled={locked}
                        aria-current={active ? "step" : undefined}
                        onClick={() => {
                          if (idx <= maxVisitedStep && idx !== step) {
                            hasNavigatedRef.current = true;
                            setStepDirection(idx > step ? 1 : -1);
                            setStep(idx);
                          }
                        }}
                        className="flex min-h-11 flex-col justify-center text-left disabled:cursor-not-allowed"
                      >
                        <span
                          className={cn(
                            "block h-1.5 w-full rounded-full transition-colors",
                            done || active ? "bg-[#0B3B2E]" : "bg-[#E3D9C8]"
                          )}
                        />
                        <span
                          className={cn(
                            "tabular-nums mt-2 block text-xs font-semibold",
                            active
                              ? "text-[#0B3B2E]"
                              : done
                                ? "text-[#73531C]"
                                : "text-[#4E5D57]"
                          )}
                        >
                          {idx + 1}. {label}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* STEP 1: Route & Dates */}
                  <DirectionalSwap triggerKey={step} direction={stepDirection}>
                  {step === 0 && (
                    <div className="space-y-5">
                      <div>
                        <h2
                          ref={stepHeadingRef}
                          tabIndex={-1}
                          className="font-display text-3xl font-semibold text-[#0B3B2E]"
                        >
                          Where &amp; When Would You Like to Travel?
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Choose your journey type, destinations, departure
                          point, dates, and group size.
                        </p>
                      </div>

                      <div
                        role="group"
                        aria-label="Trip scope"
                        className="grid gap-2.5 sm:grid-cols-3"
                      >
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
                            aria-pressed={tripScope === scope}
                            onClick={() => handleScopeChange(scope)}
                            className={cn(
                              "press-feedback min-h-11 rounded-xl border px-4 py-3 text-xs font-semibold",
                              tripScope === scope
                                ? "border-[#0B3B2E] bg-[#0B3B2E] text-white"
                                : "border-[#8D8679] bg-[#FAF7F2] text-[#0B3B2E] hover:border-[#0B3B2E]"
                            )}
                          >
                            {scope}
                          </button>
                        ))}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ct-destination"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Destination(s) *
                          </label>
                          <input
                            id="ct-destination"
                            name="destination"
                            type="text"
                            required
                            aria-invalid={Boolean(stepErrors.destination)}
                            aria-describedby={
                              stepErrors.destination
                                ? "ct-destination-error"
                                : undefined
                            }
                            value={destination}
                            onChange={(e) => {
                              setDestination(e.target.value);
                              if (stepErrors.destination) {
                                setStepErrors((prev) => ({
                                  ...prev,
                                  destination: undefined,
                                }));
                              }
                            }}
                            placeholder="e.g., Sigiriya, Ella & Galle OR Tokyo & Kyoto"
                            className={cn(
                              "mt-1 w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                              stepErrors.destination
                                ? "border-red-600"
                                : "border-[#8D8679]"
                            )}
                          />
                          {stepErrors.destination && (
                            <p
                              id="ct-destination-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-red-700"
                            >
                              {stepErrors.destination}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="ct-starting-location"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Starting Location / Departure City *
                          </label>
                          <input
                            id="ct-starting-location"
                            name="startingLocation"
                            type="text"
                            required
                            aria-invalid={Boolean(stepErrors.startingLocation)}
                            aria-describedby={
                              stepErrors.startingLocation
                                ? "ct-starting-location-error"
                                : undefined
                            }
                            value={startingLocation}
                            onChange={(e) => {
                              setStartingLocation(e.target.value);
                              if (stepErrors.startingLocation) {
                                setStepErrors((prev) => ({
                                  ...prev,
                                  startingLocation: undefined,
                                }));
                              }
                            }}
                            placeholder="e.g., London, Colombo, Sydney, BIA Airport"
                            className={cn(
                              "mt-1 w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                              stepErrors.startingLocation
                                ? "border-red-600"
                                : "border-[#8D8679]"
                            )}
                          />
                          {stepErrors.startingLocation && (
                            <p
                              id="ct-starting-location-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-red-700"
                            >
                              {stepErrors.startingLocation}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="ct-start-date"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Preferred Start Date
                          </label>
                          <input
                            id="ct-start-date"
                            name="startDate"
                            type="date"
                            value={startDate}
                            onChange={(e) => {
                              setStartDate(e.target.value);
                              if (stepErrors.endDate) {
                                setStepErrors((prev) => ({
                                  ...prev,
                                  endDate: undefined,
                                }));
                              }
                            }}
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ct-end-date"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Preferred Return Date
                          </label>
                          <input
                            id="ct-end-date"
                            name="endDate"
                            type="date"
                            min={startDate || undefined}
                            aria-invalid={Boolean(stepErrors.endDate)}
                            aria-describedby={
                              stepErrors.endDate ? "ct-end-date-error" : undefined
                            }
                            value={endDate}
                            onChange={(e) => {
                              setEndDate(e.target.value);
                              if (stepErrors.endDate) {
                                setStepErrors((prev) => ({
                                  ...prev,
                                  endDate: undefined,
                                }));
                              }
                            }}
                            className={cn(
                              "mt-1 w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                              stepErrors.endDate
                                ? "border-red-600"
                                : "border-[#8D8679]"
                            )}
                          />
                          {stepErrors.endDate && (
                            <p
                              id="ct-end-date-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-red-700"
                            >
                              {stepErrors.endDate}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="ct-travellers"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Number of Travellers *
                          </label>
                          <input
                            id="ct-travellers"
                            name="travellers"
                            required
                            type="number"
                            min={1}
                            max={150}
                            aria-invalid={Boolean(stepErrors.travellers)}
                            aria-describedby={
                              stepErrors.travellers
                                ? "ct-travellers-error"
                                : undefined
                            }
                            value={travellers}
                            onChange={(e) => {
                              setTravellers(e.target.value);
                              if (stepErrors.travellers) {
                                setStepErrors((prev) => ({
                                  ...prev,
                                  travellers: undefined,
                                }));
                              }
                            }}
                            className={cn(
                              "tabular-nums mt-1 w-full rounded-xl border bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                              stepErrors.travellers
                                ? "border-red-600"
                                : "border-[#8D8679]"
                            )}
                          />
                          {stepErrors.travellers && (
                            <p
                              id="ct-travellers-error"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-red-700"
                            >
                              {stepErrors.travellers}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Budget, Accommodation & Transport */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <h2
                          ref={stepHeadingRef}
                          tabIndex={-1}
                          className="font-display text-3xl font-semibold text-[#0B3B2E]"
                        >
                          Budget, Accommodation &amp; Transport Preferences
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Help us match the ideal hotel tier and vehicle comfort
                          to your trip.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="ct-currency"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Currency
                          </label>
                          <select
                            id="ct-currency"
                            name="currency"
                            value={currency}
                            onChange={(e) =>
                              setCurrency(e.target.value as "USD" | "LKR")
                            }
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="LKR">Sri Lankan Rupees (LKR)</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="ct-budget"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Estimated Total / Per-Person Budget
                          </label>
                          <input
                            id="ct-budget"
                            name="budget"
                            type="text"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            placeholder={
                              currency === "LKR"
                                ? "e.g., 150,000 LKR total or flexible"
                                : "e.g., $2,500 per person or flexible"
                            }
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <p
                          id="ct-accommodation-label"
                          className="block text-xs font-semibold text-[#17211E]"
                        >
                          Accommodation Preference
                        </p>
                        <div
                          role="group"
                          aria-labelledby="ct-accommodation-label"
                          className="mt-2 grid gap-2 sm:grid-cols-2"
                        >
                          {ACCOMMODATION_OPTIONS.map((opt) => (
                            <button
                              type="button"
                              key={opt}
                              aria-pressed={accommodation === opt}
                              onClick={() => setAccommodation(opt)}
                              className={cn(
                                "press-feedback min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold",
                                accommodation === opt
                                  ? "border-[#0B3B2E] bg-[#E6F0EC] text-[#0B3B2E]"
                                  : "border-[#8D8679] bg-white text-[#4E5D57] hover:border-[#0B3B2E]"
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ct-transport"
                          className="block text-xs font-semibold text-[#17211E]"
                        >
                          Transport Preference
                        </label>
                        <select
                          id="ct-transport"
                          name="transport"
                          value={transport}
                          onChange={(e) => setTransport(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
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
                        <h2
                          ref={stepHeadingRef}
                          tabIndex={-1}
                          className="font-display text-3xl font-semibold text-[#0B3B2E]"
                        >
                          Preferred Activities &amp; Requirements
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Select the activities you want included.
                        </p>
                      </div>

                      <div
                        role="group"
                        aria-label="Preferred activities"
                        className="flex flex-wrap gap-2"
                      >
                        {ACTIVITY_OPTIONS.map((act) => {
                          const active = activities.includes(act);
                          return (
                            <button
                              type="button"
                              key={act}
                              aria-pressed={active}
                              onClick={() => toggleActivity(act)}
                              className={cn(
                                "press-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold",
                                active
                                  ? "border-[#0B3B2E] bg-[#0B3B2E] text-white"
                                  : "border-[#8D8679] bg-[#FAF7F2] text-[#4E5D57] hover:border-[#0B3B2E]"
                              )}
                            >
                              {active && (
                                <Check
                                  className="h-3.5 w-3.5 text-[#E0B764]"
                                  aria-hidden="true"
                                />
                              )}
                              {act}
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label
                          htmlFor="ct-special-requirements"
                          className="block text-xs font-semibold text-[#17211E]"
                        >
                          Special Requirements (Dietary, Celebrations, Mobility,
                          Flights/Visas Needed)
                        </label>
                        <textarea
                          id="ct-special-requirements"
                          name="specialRequirements"
                          rows={4}
                          value={specialRequirements}
                          onChange={(e) =>
                            setSpecialRequirements(e.target.value)
                          }
                          placeholder="Honeymoon surprise, halal/vegetarian meals, travelling with infants or seniors, need international flights & visa assistance bundled..."
                          className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 4: Contact Information */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2
                          ref={stepHeadingRef}
                          tabIndex={-1}
                          className="font-display text-3xl font-semibold text-[#0B3B2E]"
                        >
                          Where Should We Send Your Custom Itinerary?
                        </h2>
                        <p className="mt-1 text-xs text-[#4E5D57]">
                          Our travel team will review your request and prepare a
                          tailored day-by-day plan and transparent quotation.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ct-full-name"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="ct-full-name"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Your full name"
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ct-email"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Email Address *
                          </label>
                          <input
                            id="ct-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ct-phone"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="ct-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+94 77 123 4567"
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ct-nationality"
                            className="block text-xs font-semibold text-[#17211E]"
                          >
                            Country / Nationality
                          </label>
                          <input
                            id="ct-nationality"
                            name="nationality"
                            type="text"
                            autoComplete="country-name"
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                            placeholder="e.g., Sri Lanka, United Kingdom, Germany"
                            className="mt-1 w-full rounded-xl border border-[#8D8679] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#17211E] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  </DirectionalSwap>

                  {mutation.isError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
                    >
                      {mutation.error.message}
                    </p>
                  )}

                  {/* Step Controls */}
                  <div className="flex items-center justify-between border-t border-[#F1EAE0] pt-6">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          hasNavigatedRef.current = true;
                          setStepDirection(-1);
                          setStep(step - 1);
                        }}
                        className="press-feedback inline-flex min-h-11 items-center gap-2 rounded-full border border-[#8D8679] px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] hover:bg-[#FAF7F2]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={advanceStep}
                        className="press-feedback inline-flex min-h-11 items-center justify-center rounded-full bg-[#0B3B2E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442]"
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="press-feedback inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C6973F] px-7 py-3.5 text-sm font-bold text-[#0B3B2E] shadow-md hover:bg-[#d8aa50] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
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
          <div className="sticky top-28 rounded-3xl bg-[#0B3B2E] p-7 text-[#FAF7F2] shadow-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-[#E0B764]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Live Trip Brief
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-semibold">
              Your Customised Plan
            </h2>

            <dl className="mt-5 space-y-3 border-t border-[#FAF7F2]/20 pt-5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Scope</dt>
                <dd className="text-right font-semibold">{tripScope}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Destination</dt>
                <dd className="text-right font-semibold">
                  {destination || "Not selected yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Starting From</dt>
                <dd className="text-right font-semibold">
                  {startingLocation || "Not set yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Dates</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {startDate || "Flexible"}
                  {endDate ? ` to ${endDate}` : ""}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Travellers</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {travellers}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Budget</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {budget ? `${currency} ${budget}` : `Flexible (${currency})`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Stay</dt>
                <dd className="text-right font-semibold">{accommodation}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#FAF7F2]/80">Transport</dt>
                <dd className="text-right font-semibold">{transport}</dd>
              </div>
            </dl>

            {activities.length > 0 && (
              <div className="mt-5 border-t border-[#FAF7F2]/20 pt-4">
                <p className="tabular-nums text-xs font-medium text-[#E0B764]">
                  Selected Activities ({activities.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-[#125442] px-2.5 py-1 text-xs text-[#FAF7F2]"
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
