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

interface FooterProps {
  transparent?: boolean;
  hasSeamlessTop?: boolean;
}

export function Footer({
  transparent = false,
  hasSeamlessTop = false,
}: FooterProps = {}) {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I have a travel enquiry.`
  );

  return (
    <footer
      className={
        transparent
          ? "relative z-10 bg-transparent text-cream"
          : "border-t border-cream/15 bg-forest text-cream"
      }
    >
      {hasSeamlessTop && (
        <div className="section-container">
          <div className="border-t border-cream/20" />
        </div>
      )}
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="light" className="h-14 sm:h-16" />
            <p className="mt-5 max-w-sm text-body-sm leading-relaxed text-cream/80">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-display text-2xl font-normal text-cream">
              There&apos;s more{" "}
              <em className="italic text-sun-gold">out there.</em>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/customise-trip" className="btn-special">
                Plan my trip
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet-dark"
              >
                <MessageCircle className="h-4 w-4 text-sun-gold" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Tours */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-body font-bold text-sun-gold">
              Tours
            </h2>
            <ul className="mt-4 space-y-1 text-body-sm text-cream/85">
              <li>
                <Link href="/" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/sri-lanka-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Sri Lanka
                </Link>
              </li>
              <li>
                <Link
                  href="/international-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Trips abroad
                </Link>
              </li>
              <li>
                <Link
                  href="/domestic-tours"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Local tours
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/customise-trip"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Plan my trip
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-body font-bold text-sun-gold">
              Services
            </h2>
            <ul className="mt-4 space-y-1 text-body-sm text-cream/85">
              <li>
                <Link
                  href="/visa-services"
                  className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white"
                >
                  Visa help (22 countries)
                </Link>
              </li>
              <li>
                <Link href="/flights" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Flights
                </Link>
              </li>
              <li>
                <Link href="/vehicles" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Cars and vans
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Hotels &amp; stays
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex min-h-10 items-center py-1 transition-colors hover:text-white">
                  Contact &amp; reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-body font-bold text-sun-gold">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-body-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-gold" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sun-gold" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sun-gold" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun-gold" aria-hidden="true" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Notice + Compliance Strip */}
        <div className="mt-12 rounded-2xl border border-cream/15 bg-forest-deep/75 p-4 text-caption leading-relaxed text-cream/85 backdrop-blur-xs">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sun-gold" aria-hidden="true" />
            <p>{siteConfig.legal.visaDisclaimer}</p>
          </div>
        </div>

        {/* Bottom Legal Links */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 text-caption text-cream/75 sm:flex-row">
          <p>© {year} {siteConfig.brandName}</p>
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
              Cookie &amp; Data Protection Notice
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
