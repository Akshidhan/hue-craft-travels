import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy",
  description:
    "Clear cancellation tiers, airline ticket rules, visa fee terms, and refund timelines for bookings arranged with elsewhere Travels & Tours.",
  path: "/legal/cancellation-refund-policy",
});

export default function CancellationPolicyPage() {
  return (
    <LegalDocumentLayout title="Cancellation & Refund Policy">
      <p>
        <strong>{siteConfig.brandName}</strong> strives to maintain fair,
        transparent cancellation terms aligned with our airline, hotel, and
        ground-supplier partners.
      </p>
      <h2>1. Tour Packages &amp; Hotel Bookings</h2>
      <ul>
        <li>Booking deposit: A 30% non-refundable deposit confirms your hotels, transport, and itinerary allocation. The remaining balance is due 30 days before arrival.</li>
        <li>30+ days before arrival: Full refund of any balance paid above the 30% non-refundable deposit, less bank charges and already-issued permits or train tickets.</li>
        <li>15–29 days before arrival: 50% cancellation fee, or the actual non-refundable partner hotel cost if higher.</li>
        <li>14 days or less / No-show: Non-refundable unless supplier waivers are obtained on compassionate grounds.</li>
      </ul>
      <h2>2. Flight Tickets</h2>
      <p>
        Airline refunds and date-change penalties are governed strictly by the
        issuing airline&apos;s fare rules communicated prior to ticketing.
      </p>
      <h2>3. Visa Assistance Fees</h2>
      <p>
        Government embassy fees, VFS/centre charges, and completed documentation
        consultation fees are non-refundable regardless of embassy decision.
      </p>
      <h2>4. Refund Processing</h2>
      <p>
        Approved refunds are processed via original payment channel or bank
        transfer within 10–14 business days once supplier credits are received.
      </p>
    </LegalDocumentLayout>
  );
}
