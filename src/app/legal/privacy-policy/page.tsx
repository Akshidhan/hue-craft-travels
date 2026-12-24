import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How elsewhere Travels & Tours collects, protects, and uses traveller enquiry and booking information in compliance with Sri Lanka PDPA standards.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout title="Privacy Policy">
      <p>
        <strong>{siteConfig.brandName}</strong> respects your privacy and is
        committed to protecting personal data submitted across our Sri Lanka and
        international travel platform in accordance with applicable Sri Lankan
        Personal Data Protection Act (PDPA) and international privacy standards.
      </p>
      <h2>1. Information We Collect</h2>
      <ul>
        <li>Contact details: full name, email address, phone/WhatsApp number, and nationality.</li>
        <li>Travel brief details: destinations, dates, passenger counts, accommodation, flight, vehicle, or visa guidance preferences.</li>
        <li>Customer communications, quotations, booking references, and voluntary testimonials.</li>
      </ul>
      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To prepare personalised itineraries, flight quotations, hotel allocations, and vehicle dispatch confirmations.</li>
        <li>To communicate booking references and status updates via email, phone, or WhatsApp.</li>
        <li>To coordinate confirmed services strictly with vetted partner hotels, airlines, and transport suppliers.</li>
      </ul>
      <h2>3. Data Security &amp; Retention</h2>
      <p>
        Enquiry and customer records are stored securely with encrypted database
        transport and strict staff-only Row Level Security access controls. We
        keep your enquiry and booking details for up to 3 years after your last
        trip or enquiry for accounting, repeat-booking support, and legal
        obligations, unless you ask us to delete them earlier. We never sell
        personal data to third-party brokers.
      </p>
      <h2>4. Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal
        records at any time by emailing{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-[#0B3B2E] underline">
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </LegalDocumentLayout>
  );
}
