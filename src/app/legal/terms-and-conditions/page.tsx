import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Booking quotations, visa guidance disclaimers, partner vehicle confirmations, and passport requirements for elsewhere Travels & Tours services.",
  path: "/legal/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalDocumentLayout title="Terms & Conditions">
      <p>
        These Terms &amp; Conditions govern all travel enquiries, quotations,
        and confirmed bookings arranged through{" "}
        <strong>{siteConfig.brandName}</strong>.
      </p>
      <h2>1. Quotations &amp; Confirmations</h2>
      <p>
        Published website rates are indicative starting prices in USD (for
        international and Sri Lanka inbound tours) or fixed LKR (for local Sri
        Lanka tours and vehicles). Exact availability, airline fare rules, and
        seasonal supplements are confirmed in your written quotation accompanied
        by a booking reference (for example, EW-2026-1001).
      </p>
      <h2>2. Visa Assistance Compliance</h2>
      <p>{siteConfig.legal.visaDisclaimer}</p>
      <h2>3. Vehicle Rentals &amp; Partner Suppliers</h2>
      <p>
        Vehicle availability is confirmed directly with our vetted partner fleet
        providers prior to final confirmation. Chauffeur duties, mileage
        allowances, and toll rules are clearly specified on your booking voucher.
      </p>
      <h2>4. Travel Insurance &amp; Passports</h2>
      <p>
        Travellers are responsible for holding passports valid for at least 6
        months beyond travel dates and carrying comprehensive travel medical
        insurance for international journeys.
      </p>
    </LegalDocumentLayout>
  );
}
