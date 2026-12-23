import { siteConfig } from "@/i18n/en";

export function TravelAgencyJsonLd() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://huecrafttravels.com";

  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.brandName,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteUrl,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 42, Galle Road, Colombo 03",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    areaServed: ["Sri Lanka", "Worldwide"],
  };

  const serialized = JSON.stringify(schema).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
