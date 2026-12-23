import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import {
  BreadcrumbJsonLd,
  FaqPageJsonLd,
  VisaServiceJsonLd,
} from "@/components/seo/JsonLd";
import { VisaCountryDetailClient } from "@/components/visa/VisaCountryDetailClient";
import { fetchVisaCountryBySlug } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const country = await fetchVisaCountryBySlug(slug);
  if (!country) {
    return buildPageMetadata({
      title: "Visa Guide Not Found",
      description: "The requested visa country guide could not be found.",
      path: `/visa-services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${country.country_name} Visa Guide & Checklist`,
    description: `${country.country_name} visa guidance from Sri Lanka: official embassy link, document checklist, application steps, fees, and processing timelines.`,
    path: `/visa-services/${country.slug}`,
    image: country.bg_image_url || "/opengraph-image",
    imageAlt: `${country.country_name} visa assistance guide from Sri Lanka`,
  });
}

export default async function VisaCountryPage({ params }: Props) {
  const { slug } = await params;
  const country = await fetchVisaCountryBySlug(slug);
  if (!country) notFound();

  return (
    <SiteShell>
      <VisaServiceJsonLd country={country} />
      <FaqPageJsonLd faqs={country.faqs} />
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Visa Services", href: "/visa-services" },
          {
            label: `${country.country_name} Visa Guide`,
            href: `/visa-services/${country.slug}`,
          },
        ]}
      />
      <VisaCountryDetailClient country={country} />
      <RelatedServicesStrip
        heading={`Planning Your ${country.country_name} Trip?`}
        paths={["/flights", "/international-tours", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
