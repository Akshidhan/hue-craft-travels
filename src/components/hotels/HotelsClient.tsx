"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, Hotel, MessageCircle, Send } from "lucide-react";
import { SettleIn } from "@/components/motion/MotionPrimitives";
import { HOTEL_CATEGORIES } from "@/data/vehicles-experiences";
import { useSubmitEnquiryMutation } from "@/hooks/queries/use-catalog";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function HotelsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    HOTEL_CATEGORIES[0].title
  );
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const [mealPlan, setMealPlan] = useState("Bed & Breakfast");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferences, setPreferences] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const mutation = useSubmitEnquiryMutation();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      enquiry_type: "hotel",
      full_name: fullName,
      email,
      phone,
      source_page: "/hotels",
      website,
      form_loaded_at: loadedAt,
      details: {
        accommodation_category: selectedCategory,
        destination,
        check_in: checkIn,
        check_out: checkOut,
        guests: Number(guests) || 2,
        rooms: Number(rooms) || 1,
        meal_plan: mealPlan,
        preferences,
      },
    });
  }

  return (
    <div className="section-container py-14 space-y-14">
      {/* 7 Accommodation Categories */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
          Curated Stays Worldwide &amp; Across Sri Lanka
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E] sm:text-4xl">
          Choose Your Accommodation Style
        </h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOTEL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.title;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.title)}
                className={cn(
                  "press-feedback group overflow-hidden rounded-2xl border bg-white text-left",
                  active
                    ? "border-[#0B3B2E] ring-2 ring-[#C6973F]"
                    : "border-[#E3D9C8] hover:border-[#C6973F]"
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
                  <Image
                    src={cat.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="hover-zoom-img object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C6973F]">
                    {cat.tagline}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D57]">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedicated Hotel & Accommodation Enquiry Form */}
      <div className="rounded-3xl border border-[#E3D9C8] bg-white p-6 shadow-lg sm:p-10">
        {mutation.isSuccess ? (
          <SettleIn scale={0.97} className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B2E]" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6973F]">
              Accommodation Enquiry Received
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#0B3B2E]">
              Ref: {mutation.data.bookingRef}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4E5D57]">
              {mutation.data.message}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello Hue Craft Stays Desk, my hotel enquiry ref is ${mutation.data.bookingRef} (${selectedCategory} in ${destination}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => mutation.reset()}
                className="press-feedback rounded-full border border-[#0B3B2E]/20 px-5 py-2.5 text-sm font-semibold text-[#0B3B2E]"
              >
                New Hotel Enquiry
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

            <div className="flex items-center gap-3 border-b border-[#F1EAE0] pb-5">
              <span className="rounded-xl bg-[#E6F0EC] p-3 text-[#0B3B2E]">
                <Hotel className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0B3B2E]">
                  Hotel &amp; Accommodation Enquiry
                </h2>
                <p className="text-xs text-[#4E5D57]">
                  Selected Style:{" "}
                  <strong className="text-[#0B3B2E]">{selectedCategory}</strong>
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#17211E]">
                  Destination (City, Region or Hotel Name) *
                </label>
                <input
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Galle Fort, Ella, Maldives, Tokyo"
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Check-In Date *
                </label>
                <input
                  required
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Check-Out Date *
                </label>
                <input
                  required
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Accommodation Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                >
                  {HOTEL_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Number of Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Rooms Needed
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#17211E]">
                  Meal Plan Preference
                </label>
                <select
                  value={mealPlan}
                  onChange={(e) => setMealPlan(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                >
                  <option value="Room Only">Room Only</option>
                  <option value="Bed & Breakfast">Bed &amp; Breakfast</option>
                  <option value="Half Board">Half Board (B &amp; D)</option>
                  <option value="Full Board">Full Board</option>
                  <option value="All-Inclusive">All-Inclusive</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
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

            <div>
              <label className="block text-xs font-semibold text-[#17211E]">
                Accommodation Preferences &amp; Budget Notes
              </label>
              <textarea
                rows={3}
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="Private pool, beachfront, connecting family rooms, honeymoon setup, or budget per night..."
                className="mt-1 w-full rounded-xl border border-[#E3D9C8] bg-[#FAF7F2] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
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
              className="press-feedback inline-flex items-center gap-2 rounded-full bg-[#0B3B2E] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#125442] disabled:opacity-60"
            >
              <Send className="h-4 w-4 text-[#C6973F]" />
              {mutation.isPending
                ? "Submitting Request..."
                : "Request Accommodation Quote"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
