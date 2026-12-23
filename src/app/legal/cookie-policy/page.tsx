import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { siteConfig } from "@/i18n/en";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie & Data Protection Notice",
  description:
    "Learn how Hue Craft Travels & Tourism uses essential session cookies and optional consent-gated analytics cookies across our travel website.",
  path: "/legal/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalDocumentLayout title="Cookie & Data Protection Notice">
      <p>
        This notice explains how <strong>{siteConfig.brandName}</strong> uses
        cookies and browser storage technologies when you browse our website.
      </p>
      <h2>1. Essential Cookies</h2>
      <p>
        Required for secure form handling, staff authentication sessions, and
        remembering your cookie consent preference. These cannot be disabled
        without impacting site security.
      </p>
      <h2>2. Analytics Cookies (Optional)</h2>
      <p>
        When enabled with your consent, privacy-conscious analytics (such as
        Google Analytics) help us understand which Sri Lanka and international
        guides visitors find most useful so we can continually improve the
        platform.
      </p>
      <h2>3. Managing Your Preferences</h2>
      <p>
        You may clear or disable cookies anytime through your browser settings
        or select &ldquo;Essential Only&rdquo; on our consent banner.
      </p>
    </LegalDocumentLayout>
  );
}
