import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { VisaCountryDetailClient } from "@/components/visa/VisaCountryDetailClient";
import { fetchVisaCountryBySlug } from "@/lib/data/catalog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const country = await fetchVisaCountryBySlug(slug);
  if (!country) return { title: "Visa Guide Not Found" };

  return {
    title: `${country.country_name} Visa Assistance & Document Checklist`,
    description: `${country.country_name} visa guidance from Sri Lanka: official immigration link, process steps, document checklist, fees, appointment & processing info.`,
  };
}

export default async function VisaCountryPage({ params }: Props) {
  const { slug } = await params;
  const country = await fetchVisaCountryBySlug(slug);
  if (!country) notFound();

  return (
    <SiteShell>
      <VisaCountryDetailClient country={country} />
    </SiteShell>
  );
}
