import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { TourDetailClient } from "@/components/tours/TourDetailClient";
import { fetchTourBySlug } from "@/lib/data/catalog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTourBySlug(slug);
  if (!tour) return { title: "Package Not Found" };

  return {
    title: tour.title,
    description: `${tour.duration_days} Days / ${tour.duration_nights} Nights in ${tour.destination}. ${tour.accommodation_summary}`,
  };
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = await fetchTourBySlug(slug);
  if (!tour) notFound();

  return (
    <SiteShell>
      <TourDetailClient tour={tour} />
    </SiteShell>
  );
}
