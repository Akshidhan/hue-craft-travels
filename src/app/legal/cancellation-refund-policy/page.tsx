import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy",
  description:
    "Clear cancellation tiers, airline ticket rules, visa fee terms, and refund timelines for bookings arranged with Hue Craft Travels & Tourism.",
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
        <li>30+ days before arrival: Full refund less non-refundable deposits, bank charges, and already-issued permits/train tickets.</li>
        <li>15–29 days before arrival: Subject to 50% cancellation fee or partner hotel actuals (whichever applies).</li>
        <li>Under 14 days / No-show: Non-refundable unless supplier waivers are obtained on compassionate grounds.</li>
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
