import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { BreadcrumbJsonLd, TourPackageJsonLd } from "@/components/seo/JsonLd";
import { TourDetailClient } from "@/components/tours/TourDetailClient";
import { fetchTourBySlug } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

function getTourCategoryBreadcrumb(tourType: string) {
  if (tourType === "international") {
    return { label: "International Tours", href: "/international-tours" };
  }
  if (tourType === "domestic") {
    return { label: "Domestic Tours", href: "/domestic-tours" };
  }
  return { label: "Sri Lanka Tours", href: "/sri-lanka-tours" };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTourBySlug(slug);
  if (!tour) {
    return buildPageMetadata({
      title: "Package Not Found",
      description: "The requested tour package could not be found.",
      path: `/tours/${slug}`,
      noIndex: true,
    });
  }

  const rawDesc = `${tour.duration_days} Days / ${tour.duration_nights} Nights in ${tour.destination}. ${tour.accommodation_summary}`;
  const description =
    rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;

  return buildPageMetadata({
    title: tour.title,
    description,
    path: `/tours/${tour.slug}`,
    image: tour.images[0] || "/opengraph-image",
    imageAlt: `${tour.title} — ${tour.destination} travel package`,
  });
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = await fetchTourBySlug(slug);
  if (!tour) notFound();

  const parentCrumb = getTourCategoryBreadcrumb(tour.tour_type);
  const relatedPaths =
    tour.tour_type === "international"
      ? ["/visa-services", "/flights", "/hotels", "/customise-trip"]
      : ["/experiences", "/vehicles", "/hotels", "/customise-trip"];

  return (
    <SiteShell>
      <TourPackageJsonLd tour={tour} />
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          parentCrumb,
          { label: tour.title, href: `/tours/${tour.slug}` },
        ]}
      />
      <TourDetailClient tour={tour} />
      <RelatedServicesStrip
        heading="Pair This Package With Seamless Travel Support"
        paths={relatedPaths}
      />
    </SiteShell>
  );
}
