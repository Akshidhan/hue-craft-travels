import { siteConfig } from "@/i18n/en";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/seo";
import type { SiteFaq, TourPackage, VisaCountry } from "@/types/domain";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}

export function TravelAgencyJsonLd() {
  const siteUrl = getSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.brandName,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteUrl,
    image: getAbsoluteUrl("/opengraph-image"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 11, Charlemont Road, Colombo 06",
      addressLocality: "Colombo",
      addressRegion: "Western Province",
      addressCountry: "LK",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:30",
        closes: "18:30",
      },
    ],
    areaServed: ["Sri Lanka", "Worldwide"],
  };

  return <JsonLdScript data={schema} />;
}

export function WebSiteJsonLd() {
  const siteUrl = getSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteConfig.brandName,
    url: siteUrl,
    inLanguage: "en",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };

  return <JsonLdScript data={schema} />;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  if (items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: getAbsoluteUrl(item.href) } : {}),
    })),
  };

  return <JsonLdScript data={schema} />;
}

export function FaqPageJsonLd({
  faqs,
}: {
  faqs: Array<Pick<SiteFaq, "question" | "answer">>;
}) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLdScript data={schema} />;
}

export function TourPackageJsonLd({ tour }: { tour: TourPackage }) {
  const siteUrl = getSiteUrl();
  const tourUrl = getAbsoluteUrl(`/tours/${tour.slug}`);
  const coverImage = tour.images[0]
    ? getAbsoluteUrl(tour.images[0])
    : getAbsoluteUrl("/opengraph-image");

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: `${tour.duration_days} Days / ${tour.duration_nights} Nights in ${tour.destination}. ${tour.accommodation_summary}`,
    url: tourUrl,
    image: coverImage,
    touristType:
      tour.tour_type === "domestic"
        ? "Sri Lankan Domestic Travellers"
        : tour.tour_type === "inbound"
          ? "International Visitors to Sri Lanka"
          : "Outbound International Travellers",
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: tour.starting_price,
      priceCurrency: tour.currency,
      availability: "https://schema.org/InStock",
      url: tourUrl,
    },
    ...(tour.itinerary.length > 0
      ? {
          itinerary: {
            "@type": "ItemList",
            numberOfItems: tour.itinerary.length,
            itemListElement: tour.itinerary.map((day, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: `Day ${day.day}: ${day.title}`,
              description: day.description,
            })),
          },
        }
      : {}),
  };

  return <JsonLdScript data={schema} />;
}

export function VisaServiceJsonLd({ country }: { country: VisaCountry }) {
  const siteUrl = getSiteUrl();
  const pageUrl = getAbsoluteUrl(`/visa-services/${country.slug}`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${country.country_name} Visa Assistance & Document Support`,
    serviceType: "Visa Documentation Guidance",
    description: country.overview,
    url: pageUrl,
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    ...(country.official_website_url.startsWith("https://")
      ? { isRelatedTo: country.official_website_url }
      : {}),
  };

  return <JsonLdScript data={schema} />;
}
