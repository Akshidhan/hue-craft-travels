"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Compass,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import {
  DirectionalSwap,
  SettleIn,
} from "@/components/motion/MotionPrimitives";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import {
  CONTINENTS,
  SEED_INTERNATIONAL_DESTINATIONS,
  SEED_SRI_LANKA_CATEGORIES,
  SEED_SRI_LANKA_DESTINATIONS,
  SRI_LANKA_PROVINCES,
} from "@/data/destinations-catalogue";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type {
  ContinentName,
  InternationalDestinationRecord,
  SriLankaCategoryRecord,
  SriLankaDestinationRecord,
  SriLankaProvince,
} from "@/types/domain";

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

const INTERNATIONAL_ACTIVITY_OPTIONS = [
  "Cultural & Heritage Sightseeing",
  "City Breaks & Shopping",
  "Beaches & Island Resorts",
  "Honeymoon & Luxury Retreats",
  "Family & Theme Parks",
  "Scenic Rail & Nature",
  "Food & Culinary Discovery",
  "Wildlife & Safari",
  "Adventure & Outdoor",
  "Wellness & Spa",
];

interface CustomiseTripClientProps {
  internationalDestinations?: InternationalDestinationRecord[];
  sriLankaDestinations?: SriLankaDestinationRecord[];
  sriLankaCategories?: SriLankaCategoryRecord[];
}

export function CustomiseTripClient({
  internationalDestinations = SEED_INTERNATIONAL_DESTINATIONS,
  sriLankaDestinations = SEED_SRI_LANKA_DESTINATIONS,
  sriLankaCategories = SEED_SRI_LANKA_CATEGORIES,
}: CustomiseTripClientProps) {
  const searchParams = useSearchParams();
  const refPackage = searchParams.get("ref") || "";
  const queryScope = searchParams.get("scope") || "";
  const queryDest = searchParams.get("dest") || "";
  const queryCategory = searchParams.get("category") || "";
  const { currency: activeCurrency } = useCurrency();

  const initialScope:
    | "Sri Lanka tour"
    | "Trip abroad"
    | "Local Sri Lanka break" =
    queryScope === "abroad"
      ? "Trip abroad"
      : queryScope === "local"
        ? "Local Sri Lanka break"
        : "Sri Lanka tour";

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
    "Sri Lanka tour" | "Trip abroad" | "Local Sri Lanka break"
  >(initialScope);
  const [destination, setDestination] = useState(
    queryDest || (refPackage ? `Inspired by: ${refPackage}` : "")
  );
  const [pickerRegion, setPickerRegion] = useState<string>("all");
  const [pickerSearch, setPickerSearch] = useState("");
  const [startingLocation, setStartingLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [currency, setCurrency] = useState<"USD" | "LKR">(
    initialScope === "Local Sri Lanka break" ? "LKR" : activeCurrency
  );
  const [currencyManuallyPicked, setCurrencyManuallyPicked] = useState(
    initialScope === "Local Sri Lanka break"
  );
  const [budget, setBudget] = useState("");
  const [accommodation, setAccommodation] = useState(ACCOMMODATION_OPTIONS[1]);
  const [transport, setTransport] = useState(
    initialScope === "Trip abroad" ? TRANSPORT_OPTIONS[6] : TRANSPORT_OPTIONS[2]
  );
  const [activities, setActivities] = useState<string[]>(() => {
    if (queryCategory) return [queryCategory];
    if (initialScope === "Trip abroad") {
      return ["Cultural & Heritage Sightseeing", "City Breaks & Shopping"];
    }
    return ["Historical", "Tea Plantation Experiences"];
  });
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
    if (!currencyManuallyPicked) {
      setCurrency(activeCurrency);
    }
  }, [activeCurrency, currencyManuallyPicked]);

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
    next: "Sri Lanka tour" | "Trip abroad" | "Local Sri Lanka break"
  ) {
    setTripScope(next);
    setPickerRegion("all");
    setPickerSearch("");
    if (next === "Local Sri Lanka break") {
      setCurrency("LKR");
      setCurrencyManuallyPicked(true);
    } else if (!currencyManuallyPicked) {
      setCurrency(activeCurrency);
    }

    if (next === "Trip abroad") {
      if (transport === TRANSPORT_OPTIONS[2]) {
        setTransport(TRANSPORT_OPTIONS[6]);
      }
      setActivities((prev) =>
        prev.filter((item) => INTERNATIONAL_ACTIVITY_OPTIONS.includes(item))
      );
    } else if (transport === TRANSPORT_OPTIONS[6]) {
      setTransport(TRANSPORT_OPTIONS[2]);
    }
  }

  const selectedDestinationList = useMemo(
    () =>
      destination
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    [destination]
  );

  function toggleDestinationPick(name: string) {
    const exists = selectedDestinationList.some(
      (item) => item.toLowerCase() === name.toLowerCase()
    );
    const updated = exists
      ? selectedDestinationList.filter(
          (item) => item.toLowerCase() !== name.toLowerCase()
        )
      : [...selectedDestinationList, name];
    setDestination(updated.join(", "));
    if (stepErrors.destination) {
      setStepErrors((prev) => ({ ...prev, destination: undefined }));
    }
  }

  const pickerChoices = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    if (tripScope === "Trip abroad") {
      return internationalDestinations
        .filter((d) => {
          if (q) {
            return (
              d.country_name.toLowerCase().includes(q) ||
              d.continent.toLowerCase().includes(q)
            );
          }
          return pickerRegion === "all" || d.continent === (pickerRegion as ContinentName);
        })
        .map((d) => ({
          id: d.slug,
          label: d.country_name,
          group: d.continent,
        }));
    }

    return sriLankaDestinations
      .filter((d) => {
        if (q) {
          return (
            d.name.toLowerCase().includes(q) ||
            d.province.toLowerCase().includes(q) ||
            d.highlight.toLowerCase().includes(q)
          );
        }
        if (pickerRegion === "all") return true;
        return (
          d.province === (pickerRegion as SriLankaProvince) ||
          d.secondary_province === (pickerRegion as SriLankaProvince)
        );
      })
      .map((d) => ({
        id: d.slug,
        label: d.name,
        group: d.province.replace(" Province", ""),
      }));
  }, [
    internationalDestinations,
    pickerRegion,
    pickerSearch,
    sriLankaDestinations,
    tripScope,
  ]);

  const activeActivityOptions = useMemo(() => {
    if (tripScope === "Trip abroad") {
      return INTERNATIONAL_ACTIVITY_OPTIONS;
    }
    return sriLankaCategories.map((c) => c.name);
  }, [sriLankaCategories, tripScope]);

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
          <div className="rounded-3xl border border-[#C9D6CE] bg-white p-6 shadow-md sm:p-10">
            <div aria-live="polite" className="sr-only">
              {mutation.isSuccess
                ? `Custom trip request received. Enquiry reference ${mutation.data.bookingRef}.`
                : ""}
            </div>
            {mutation.isSuccess ? (
              <SettleIn scale={0.97} className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE6DF] text-[#0B3B2E]">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <p className="mt-4 text-[14px] font-medium text-[#0B3B2E]">
                  Bespoke trip request received
                </p>
                <h2
                  ref={confirmationRef}
                  tabIndex={-1}
                  className="tabular-nums mt-1 font-display text-[36px] font-normal text-[#0B3B2E] sm:text-[44px]"
                >
                  Ref: {mutation.data.bookingRef}
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-[16px] leading-relaxed text-[#14231C]/80">
                  {mutation.data.message}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${siteConfig.brandName}, my trip planner reference is ${mutation.data.bookingRef}. Scope: ${tripScope}, Destination: ${destination}, Travellers: ${travellers}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-main"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E3B85C]" aria-hidden="true" />
                    Share brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      mutation.reset();
                      setStepDirection(-1);
                      setStep(0);
                      setMaxVisitedStep(0);
                    }}
                    className="btn-quiet"
                  >
                    Design another trip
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
                            done || active ? "bg-[#0B3B2E]" : "bg-[#DCE6DF]"
                          )}
                        />
                        <span
                          className={cn(
                            "tabular-nums mt-2 block text-[13px] font-semibold",
                            active
                              ? "text-[#0B3B2E]"
                              : done
                                ? "text-[#0B3B2E]/75"
                                : "text-[#14231C]/60"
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

                  <DirectionalSwap triggerKey={step} direction={stepDirection}>
                    {step === 0 && (
                      <div className="space-y-5">
                        <div>
                          <h2
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-[32px] font-normal leading-tight text-[#0B3B2E] sm:text-[38px]"
                          >
                            Where &amp; when would you like to{" "}
                            <em className="italic">travel?</em>
                          </h2>
                          <p className="mt-1 text-[14px] text-[#14231C]/75">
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
                              "Sri Lanka tour",
                              "Trip abroad",
                              "Local Sri Lanka break",
                            ] as const
                          ).map((scope) => (
                            <button
                              type="button"
                              key={scope}
                              aria-pressed={tripScope === scope}
                              onClick={() => handleScopeChange(scope)}
                              className={cn(
                                "press-feedback min-h-11 rounded-full border px-4 py-3 text-[14px] font-semibold",
                                tripScope === scope
                                  ? "border-[#0B3B2E] bg-[#0B3B2E] text-[#F7F5E9]"
                                  : "border-[#C9D6CE] bg-[#F7F5E9] text-[#0B3B2E] hover:border-[#0B3B2E]"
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
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                                "mt-1 w-full rounded-xl border bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                                stepErrors.destination
                                  ? "border-red-600"
                                  : "border-[#C9D6CE]"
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
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                                "mt-1 w-full rounded-xl border bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                                stepErrors.startingLocation
                                  ? "border-red-600"
                                  : "border-[#C9D6CE]"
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
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="ct-end-date"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                                "mt-1 w-full rounded-xl border bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                                stepErrors.endDate
                                  ? "border-red-600"
                                  : "border-[#C9D6CE]"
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
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                                "tabular-nums mt-1 w-full rounded-xl border bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm",
                                stepErrors.travellers
                                  ? "border-red-600"
                                  : "border-[#C9D6CE]"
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

                        {/* Quick Destination Picker from Supabase Catalogue */}
                        <div className="rounded-2xl border border-[#C9D6CE] bg-[#F7F5E9] p-4">
                          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-[13px] font-bold text-[#0B3B2E]">
                                {tripScope === "Trip abroad"
                                  ? `Tap to add countries (${internationalDestinations.length} destinations across 6 continents)`
                                  : `Tap to add Sri Lanka places (${sriLankaDestinations.length} places across 9 provinces)`}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <select
                                aria-label={
                                  tripScope === "Trip abroad"
                                    ? "Filter countries by continent"
                                    : "Filter Sri Lanka places by province"
                                }
                                value={pickerRegion}
                                onChange={(e) => setPickerRegion(e.target.value)}
                                className="min-h-9 rounded-lg border border-[#C9D6CE] bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#0B3B2E]"
                              >
                                <option value="all">
                                  {tripScope === "Trip abroad"
                                    ? "All 6 continents"
                                    : "All 9 provinces"}
                                </option>
                                {(tripScope === "Trip abroad"
                                  ? CONTINENTS
                                  : SRI_LANKA_PROVINCES
                                ).map((region) => (
                                  <option key={region} value={region}>
                                    {region}
                                  </option>
                                ))}
                              </select>
                              <div className="relative">
                                <Search
                                  className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0B3B2E]/60"
                                  aria-hidden="true"
                                />
                                <input
                                  type="search"
                                  value={pickerSearch}
                                  onChange={(e) =>
                                    setPickerSearch(e.target.value)
                                  }
                                  placeholder="Filter places..."
                                  aria-label="Filter destination choices"
                                  className="min-h-9 w-36 rounded-lg border border-[#C9D6CE] bg-white py-1 pl-8 pr-2.5 text-[12px] text-[#14231C] outline-none focus:border-[#0B3B2E]"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex max-h-40 flex-wrap gap-1.5 overflow-y-auto pr-1">
                            {pickerChoices.slice(0, 36).map((choice) => {
                              const picked = selectedDestinationList.some(
                                (item) =>
                                  item.toLowerCase() ===
                                  choice.label.toLowerCase()
                              );
                              return (
                                <button
                                  key={choice.id}
                                  type="button"
                                  onClick={() =>
                                    toggleDestinationPick(choice.label)
                                  }
                                  className={cn(
                                    "press-feedback inline-flex min-h-8 items-center gap-1 rounded-full border px-3 py-1 text-[12px] font-medium",
                                    picked
                                      ? "border-[#0B3B2E] bg-[#0B3B2E] text-[#F7F5E9]"
                                      : "border-[#C9D6CE] bg-white text-[#14231C] hover:border-[#0B3B2E]"
                                  )}
                                >
                                  {picked && (
                                    <Check
                                      className="h-3 w-3 text-[#E3B85C]"
                                      aria-hidden="true"
                                    />
                                  )}
                                  {choice.label}
                                </button>
                              );
                            })}
                            {pickerChoices.length > 36 && (
                              <span className="self-center px-2 text-[11px] text-[#14231C]/70">
                                +{pickerChoices.length - 36} more — pick a{" "}
                                {tripScope === "Trip abroad"
                                  ? "continent"
                                  : "province"}{" "}
                                or search above
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-5">
                        <div>
                          <h2
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-[32px] font-normal leading-tight text-[#0B3B2E] sm:text-[38px]"
                          >
                            Budget, stays &amp;{" "}
                            <em className="italic">transport</em>
                          </h2>
                          <p className="mt-1 text-[14px] text-[#14231C]/75">
                            Help us match the ideal hotel tier and vehicle
                            comfort to your trip.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor="ct-currency"
                              className="block text-[14px] font-semibold text-[#14231C]"
                            >
                              Currency
                            </label>
                            <select
                              id="ct-currency"
                              name="currency"
                              value={currency}
                              onChange={(e) => {
                                setCurrency(e.target.value as "USD" | "LKR");
                                setCurrencyManuallyPicked(true);
                              }}
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            >
                              <option value="USD">USD</option>
                              <option value="LKR">LKR (Sri Lankan Rupees)</option>
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label
                              htmlFor="ct-budget"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                                  ? "e.g., LKR 150,000 total or flexible"
                                  : "e.g., USD 2,500 per person or flexible"
                              }
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <p
                            id="ct-accommodation-label"
                            className="block text-[14px] font-semibold text-[#14231C]"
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
                                  "press-feedback min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-[14px] font-medium",
                                  accommodation === opt
                                    ? "border-[#0B3B2E] bg-[#DCE6DF] text-[#0B3B2E]"
                                    : "border-[#C9D6CE] bg-white text-[#14231C]/80 hover:border-[#0B3B2E]"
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
                            className="block text-[14px] font-semibold text-[#14231C]"
                          >
                            Transport Preference
                          </label>
                          <select
                            id="ct-transport"
                            name="transport"
                            value={transport}
                            onChange={(e) => setTransport(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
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

                    {step === 2 && (
                      <div className="space-y-5">
                        <div>
                          <h2
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-[32px] font-normal leading-tight text-[#0B3B2E] sm:text-[38px]"
                          >
                            Preferred <em className="italic">activities</em>
                          </h2>
                          <p className="mt-1 text-[14px] text-[#14231C]/75">
                            Select the experiences you want included.
                          </p>
                        </div>

                        <div
                          role="group"
                          aria-label="Preferred activities"
                          className="flex flex-wrap gap-2"
                        >
                          {activeActivityOptions.map((act) => {
                            const active = activities.includes(act);
                            return (
                              <button
                                type="button"
                                key={act}
                                aria-pressed={active}
                                onClick={() => toggleActivity(act)}
                                className={cn(
                                  "press-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-[14px] font-medium",
                                  active
                                    ? "border-[#0B3B2E] bg-[#0B3B2E] text-[#F7F5E9]"
                                    : "border-[#C9D6CE] bg-[#F7F5E9] text-[#14231C] hover:border-[#0B3B2E]"
                                )}
                              >
                                {active && (
                                  <Check
                                    className="h-3.5 w-3.5 text-[#E3B85C]"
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
                            className="block text-[14px] font-semibold text-[#14231C]"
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
                            placeholder="Honeymoon surprise, halal/vegetarian meals, travelling with infants or seniors, need flights & visa help bundled..."
                            className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <h2
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-[32px] font-normal leading-tight text-[#0B3B2E] sm:text-[38px]"
                          >
                            Where should we send your{" "}
                            <em className="italic">plan?</em>
                          </h2>
                          <p className="mt-1 text-[14px] text-[#14231C]/75">
                            Our Colombo team will reply with a day-by-day route
                            and a clear quotation.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="ct-full-name"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="ct-email"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="ct-phone"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="ct-nationality"
                              className="block text-[14px] font-semibold text-[#14231C]"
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
                              className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base text-[#14231C] focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </DirectionalSwap>

                  {mutation.isError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
                    >
                      {mutation.error.message}
                    </p>
                  )}

                  {/* Step Controls */}
                  <div className="flex items-center justify-between border-t border-[#DCE6DF] pt-6">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          hasNavigatedRef.current = true;
                          setStepDirection(-1);
                          setStep(step - 1);
                        }}
                        className="btn-quiet !px-5 !py-3 text-[15px]"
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
                        className="btn-main"
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="btn-special disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {mutation.isPending
                          ? "Creating your brief..."
                          : "Send my trip idea"}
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
          <div className="sticky top-28 rounded-3xl bg-[#0B3B2E] p-7 text-[#F7F5E9] shadow-lg">
            <div className="flex items-center gap-2 text-[14px] font-medium text-[#E3B85C]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Live trip brief
            </div>
            <h2 className="mt-1.5 font-display text-[32px] font-normal leading-tight">
              Your <em className="italic text-[#E3B85C]">plan</em>
            </h2>

            <dl className="mt-5 space-y-3 border-t border-[#F7F5E9]/20 pt-5 text-[14px]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Scope</dt>
                <dd className="text-right font-semibold">{tripScope}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Destination</dt>
                <dd className="text-right font-semibold">
                  {destination || "Not selected yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Starting from</dt>
                <dd className="text-right font-semibold">
                  {startingLocation || "Not set yet"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Dates</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {startDate || "Flexible"}
                  {endDate ? ` to ${endDate}` : ""}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Travellers</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {travellers}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Budget</dt>
                <dd className="tabular-nums text-right font-semibold">
                  {budget ? `${currency} ${budget}` : `Flexible (${currency})`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Stay</dt>
                <dd className="text-right font-semibold">{accommodation}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#F7F5E9]/75">Transport</dt>
                <dd className="text-right font-semibold">{transport}</dd>
              </div>
            </dl>

            {activities.length > 0 && (
              <div className="mt-5 border-t border-[#F7F5E9]/20 pt-4">
                <p className="tabular-nums text-[13px] font-medium text-[#E3B85C]">
                  Selected activities ({activities.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-[#072B21] px-3 py-1 text-xs text-[#F7F5E9]"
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
