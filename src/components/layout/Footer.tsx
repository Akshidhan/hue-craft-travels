import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CookiePreferencesButton } from "@/components/common/CookieBanner";
import { siteConfig } from "@/i18n/en";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I have a travel enquiry.`
  );

  return (
    <footer className="border-t border-[#C6973F]/25 bg-[#0B3B2E] text-[#FAF7F2]">
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/80">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-display text-lg italic text-[#E0B764]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/customise-trip"
                className="press-feedback inline-flex min-h-11 items-center rounded-full bg-[#C6973F] px-5 py-2.5 text-sm font-semibold text-[#0B3B2E] hover:bg-[#d8aa50]"
              >
                Plan My Trip
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="press-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#FAF7F2]/30 px-4 py-2.5 text-sm font-medium text-[#FAF7F2] hover:border-[#4ADE80] hover:bg-[#15803D]/25"
              >
                <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                WhatsApp Desk
              </a>
            </div>
          </div>

          {/* Tours & Experiences */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-lg font-semibold text-[#E0B764]">
              Explore &amp; Tours
            </h2>
            <ul className="mt-4 space-y-1 text-sm text-[#FAF7F2]/85">
              <li>
                <Link href="/" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/international-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  International Tours
                </Link>
              </li>
              <li>
                <Link
                  href="/sri-lanka-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Sri Lanka Inbound Tours
                </Link>
              </li>
              <li>
                <Link
                  href="/domestic-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Domestic Tours (LKR)
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Travel Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/customise-trip"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Customise Your Trip
                </Link>
              </li>
            </ul>
          </div>

          {/* Travel Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-[#E0B764]">
              Travel Services
            </h2>
            <ul className="mt-4 space-y-1 text-sm text-[#FAF7F2]/85">
              <li>
                <Link
                  href="/visa-services"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Visa Assistance (22 Countries)
                </Link>
              </li>
              <li>
                <Link href="/flights" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  International Flight Booking
                </Link>
              </li>
              <li>
                <Link href="/vehicles" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Vehicle Rental &amp; Transfers
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Hotels &amp; Accommodation
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  About Hue Craft
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Contact Us &amp; Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Sri Lanka Office & Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-[#E0B764]">
              Sri Lanka Travel Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F2]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B764]" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E0B764]" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E0B764]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B764]" aria-hidden="true" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Notice + Compliance Strip */}
        <div className="mt-12 rounded-2xl border border-[#FAF7F2]/15 bg-[#082E24] p-4 text-xs leading-relaxed text-[#FAF7F2]/80">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B764]" aria-hidden="true" />
            <p>{siteConfig.legal.visaDisclaimer}</p>
          </div>
        </div>

        {/* Bottom Legal Links */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#FAF7F2]/15 pt-8 text-xs text-[#FAF7F2]/75 sm:flex-row">
          <p>
            © {year} {siteConfig.brandName}. All rights reserved. Based in Sri
            Lanka.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/legal/privacy-policy"
              className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/cookie-policy"
              className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
            >
              Cookie &amp; Data Notice
            </Link>
            <Link
              href="/legal/terms-and-conditions"
              className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/legal/cancellation-refund-policy"
              className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
            >
              Cancellation &amp; Refund Policy
            </Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
