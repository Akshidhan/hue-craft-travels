"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
} from "lucide-react";
import { SettleIn } from "@/components/motion/MotionPrimitives";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import {
  useSubmitEnquiryMutation,
  useSubmitFeedbackMutation,
} from "@/hooks/queries/use-catalog";
import { siteConfig } from "@/i18n/en";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ContactClient() {
  const { currency } = useCurrency();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [loadedAt] = useState(() => Date.now());

  const [fbName, setFbName] = useState("");
  const [fbCountry, setFbCountry] = useState("");
  const [fbTrip, setFbTrip] = useState("");
  const [fbRating, setFbRating] = useState(5);
  const [fbQuote, setFbQuote] = useState("");
  const [fbWebsite, setFbWebsite] = useState("");

  const enquiryMutation = useSubmitEnquiryMutation();
  const feedbackMutation = useSubmitFeedbackMutation();

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    enquiryMutation.mutate({
      enquiry_type: "general",
      full_name: fullName,
      email,
      phone,
      preferred_currency: currency,
      source_page: "/contact",
      website,
      form_loaded_at: loadedAt,
      details: { subject, message },
    });
  }

  function handleFeedbackSubmit(e: React.FormEvent) {
    e.preventDefault();
    feedbackMutation.mutate({
      customer_name: fbName,
      origin_country: fbCountry,
      trip_type: fbTrip,
      rating: fbRating,
      quote: fbQuote,
      website: fbWebsite,
    });
  }

  return (
    <div className="section-container space-y-16 py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Direct Contact Details */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl bg-[#0B3B2E] p-8 text-[#F7F5E9]">
            <p className="text-[14px] font-medium text-[#E3B85C]">
              Colombo travel desk
            </p>
            <h2 className="mt-2 font-display text-[36px] font-normal leading-tight">
              Reach our team <em className="italic text-[#E3B85C]">directly</em>
            </h2>
            <ul className="mt-6 space-y-4 text-[15px] text-[#F7F5E9]/88">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E3B85C]" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#E3B85C]" />
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-10 items-center tabular-nums hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#E3B85C]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-10 items-center hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E3B85C]" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.brandName}, I would like to speak with a travel specialist.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-special mt-7 w-full"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-[#C9D6CE] bg-white p-6 shadow-md sm:p-10 lg:col-span-7">
          {enquiryMutation.isSuccess ? (
            <SettleIn scale={0.97} className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B2E]" aria-hidden="true" />
              <p className="mt-3 text-[14px] font-medium text-[#0B3B2E]">
                Message logged
              </p>
              <h2 className="mt-1 font-display text-[36px] font-normal text-[#0B3B2E]">
                Ref: {enquiryMutation.data.bookingRef}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-[15px] text-[#14231C]/80">
                {enquiryMutation.data.message}
              </p>
            </SettleIn>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <h2 className="font-display text-[34px] font-normal leading-tight text-[#0B3B2E]">
                Send us a <em className="italic">message</em>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[14px] font-semibold text-[#14231C]">
                    Full Name *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-semibold text-[#14231C]">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-semibold text-[#14231C]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-semibold text-[#14231C]">
                    Subject *
                  </label>
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Tours, Visa, Flights, Corporate Partnership..."
                    className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[14px] font-semibold text-[#14231C]">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#C9D6CE] bg-[#F7F5E9] px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] focus:bg-white sm:text-sm"
                />
              </div>

              {enquiryMutation.isError && (
                <p className="rounded-xl bg-red-50 px-3.5 py-2 text-sm text-red-700">
                  {enquiryMutation.error.message}
                </p>
              )}

              <button
                type="submit"
                disabled={enquiryMutation.isPending}
                className="btn-main disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#E3B85C]" />
                {enquiryMutation.isPending ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Customer Feedback / Review Section */}
      <section
        id="feedback"
        className="rounded-3xl border border-[#C9D6CE] bg-[#DCE6DF] p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <p className="text-[14px] font-medium text-[#0B3B2E]">
            Traveller reviews
          </p>
          <h2 className="mt-1 font-display text-[34px] font-normal leading-tight text-[#0B3B2E] sm:text-[44px]">
            Travelled with <em className="italic">elsewhere?</em>
          </h2>
          <p className="mt-2 text-[15px] text-[#14231C]/80">
            Verified traveller reviews help future guests plan with confidence.
          </p>
        </div>

        {feedbackMutation.isSuccess ? (
          <SettleIn
            scale={0.98}
            className="mt-6 rounded-2xl bg-white p-6 text-[15px] font-medium text-[#0B3B2E]"
          >
            ✓ {feedbackMutation.data.message}
          </SettleIn>
        ) : (
          <form
            onSubmit={handleFeedbackSubmit}
            className="mt-6 grid gap-4 sm:grid-cols-3"
          >
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={fbWebsite}
              onChange={(e) => setFbWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <input
              required
              value={fbName}
              onChange={(e) => setFbName(e.target.value)}
              placeholder="Your Name *"
              className="rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] sm:text-sm"
            />
            <input
              required
              value={fbCountry}
              onChange={(e) => setFbCountry(e.target.value)}
              placeholder="Country (e.g., Sri Lanka, UK) *"
              className="rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] sm:text-sm"
            />
            <input
              required
              value={fbTrip}
              onChange={(e) => setFbTrip(e.target.value)}
              placeholder="Trip / Service Used *"
              className="rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] sm:text-sm"
            />
            <div className="flex items-center gap-2 sm:col-span-3">
              <span className="text-[14px] font-semibold text-[#0B3B2E]">
                Rating:
              </span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setFbRating(star)}
                  aria-label={`${star} stars`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/70"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= fbRating
                        ? "fill-[#0B3B2E] text-[#0B3B2E]"
                        : "text-[#14231C]/35"
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              required
              rows={3}
              value={fbQuote}
              onChange={(e) => setFbQuote(e.target.value)}
              placeholder="Tell us about your journey, guide, visa help, or vehicle service..."
              className="rounded-xl border border-[#C9D6CE] bg-white px-3.5 py-2.5 text-base outline-none focus:border-[#0B3B2E] sm:col-span-3 sm:text-sm"
            />
            {feedbackMutation.isError && (
              <p className="text-sm font-medium text-red-700 sm:col-span-3">
                {feedbackMutation.error.message}
              </p>
            )}
            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={feedbackMutation.isPending}
                className="btn-main"
              >
                {feedbackMutation.isPending
                  ? "Submitting..."
                  : "Submit review"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
