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
          <div className="rounded-3xl bg-forest p-8 text-cream">
            <p className="text-sm font-medium text-sun-gold">
              Colombo travel desk
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal leading-tight">
              Reach our team <em className="italic text-sun-gold">directly</em>
            </h2>
            <ul className="mt-6 space-y-4 text-body-sm text-cream/88">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sun-gold" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-sun-gold" />
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-10 items-center tabular-nums hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sun-gold" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-10 items-center hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sun-gold" />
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
        <div className="rounded-3xl border border-sage-border bg-white p-6 shadow-md sm:p-10 lg:col-span-7">
          {enquiryMutation.isSuccess ? (
            <SettleIn scale={0.97} className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-forest" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-forest">
                Message logged
              </p>
              <h2 className="mt-1 font-display text-4xl font-normal text-forest">
                Ref: {enquiryMutation.data.bookingRef}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-body-sm text-ink/80">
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
              <h2 className="font-display text-heading font-normal leading-tight text-forest">
                Send us a <em className="italic">message</em>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-ink">
                    Full Name *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink">
                    Subject *
                  </label>
                  <input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Tours, Visa, Flights, Corporate Partnership..."
                    className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sage-border bg-cream px-3.5 py-2.5 text-base outline-none focus:border-forest focus:bg-white sm:text-sm"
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
                <Send className="h-4 w-4 text-sun-gold" />
                {enquiryMutation.isPending ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Customer Feedback / Review Section */}
      <section
        id="feedback"
        className="rounded-3xl border border-sage-border bg-sage p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-forest">
            Traveller reviews
          </p>
          <h2 className="mt-1 font-display text-heading font-normal leading-tight text-forest sm:text-display-sm">
            Travelled with <em className="italic">elsewhere?</em>
          </h2>
          <p className="mt-2 text-body-sm text-ink/80">
            Verified traveller reviews help future guests plan with confidence.
          </p>
        </div>

        {feedbackMutation.isSuccess ? (
          <SettleIn
            scale={0.98}
            className="mt-6 rounded-2xl bg-white p-6 text-body-sm font-medium text-forest"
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
              className="rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-base outline-none focus:border-forest sm:text-sm"
            />
            <input
              required
              value={fbCountry}
              onChange={(e) => setFbCountry(e.target.value)}
              placeholder="Country (e.g., Sri Lanka, UK) *"
              className="rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-base outline-none focus:border-forest sm:text-sm"
            />
            <input
              required
              value={fbTrip}
              onChange={(e) => setFbTrip(e.target.value)}
              placeholder="Trip / Service Used *"
              className="rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-base outline-none focus:border-forest sm:text-sm"
            />
            <div className="flex items-center gap-2 sm:col-span-3">
              <span className="text-sm font-semibold text-forest">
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
                        ? "fill-forest text-forest"
                        : "text-ink/35"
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
              className="rounded-xl border border-sage-border bg-white px-3.5 py-2.5 text-base outline-none focus:border-forest sm:col-span-3 sm:text-sm"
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
