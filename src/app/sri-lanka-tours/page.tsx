import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { SriLankaDirectoryExplorer } from "@/components/tours/SriLankaDirectoryExplorer";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { SRI_LANKA_INBOUND_FILTER_GROUPS } from "@/data/tours";
import {
  fetchSriLankaCategories,
  fetchSriLankaCategoryPlaces,
  fetchSriLankaDestinations,
  fetchTours,
} from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sri Lanka Tours",
  description:
    "Explore Sri Lanka with local chauffeur-guides — 95 destinations across all 9 provinces and 18 travel themes including wildlife, beaches, tea country, heritage, and wellness.",
  path: "/sri-lanka-tours",
  image: "/images/real/sigiriya.jpg",
  imageAlt: "Private Sri Lanka tour packages across Sigiriya, Ella, Yala and Mirissa",
});

export const revalidate = 60;

export default async function SriLankaToursPage() {
  const [initialTours, destinations, categories, categoryPlaces] =
    await Promise.all([
      fetchTours({ tourType: "inbound" }),
      fetchSriLankaDestinations(),
      fetchSriLankaCategories(),
      fetchSriLankaCategoryPlaces(),
    ]);

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/real/sigiriya.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Sri Lanka tours", href: "/sri-lanka-tours" },
              ]}
            />
            <p
              data-hero-support
              className="text-body-sm font-medium text-sun-gold"
            >
              Sri Lanka tours
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              See the island{" "}
              <em className="italic text-sun-gold">properly</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Private trips with a local guide across ancient UNESCO kingdoms,
              leopard safaris, emerald Ceylon tea estates, Ayurvedic retreats,
              and palm-fringed coasts.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <ToursCatalogView
        tourType="inbound"
        filterMode="category"
        filterGroups={SRI_LANKA_INBOUND_FILTER_GROUPS}
        initialTours={initialTours}
        enquiryType="tour_inbound"
        defaultCurrency="USD"
        customCtaTitle="Design your personalised Sri Lanka journey"
        customCtaSubtitle="Combine any of our 18 travel themes and 95 destinations across all 9 provinces into a bespoke route."
      />

      <SriLankaDirectoryExplorer
        destinations={destinations}
        categories={categories}
        categoryPlaces={categoryPlaces}
      />

      <RelatedServicesStrip
        paths={["/experiences", "/vehicles", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
