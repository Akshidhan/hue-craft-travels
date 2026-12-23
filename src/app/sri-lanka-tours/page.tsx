import type { Metadata } from "next";
import Image from "next/image";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  HeroChoreography,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import {
  SRI_LANKA_DESTINATIONS,
  SRI_LANKA_INBOUND_CATEGORIES,
} from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sri Lanka Inbound Tour Packages",
  description:
    "Explore Sri Lanka with local chauffeur-guides — Cultural, Wildlife, Beach, Honeymoon, Luxury, Tea Country, Wellness, Village & Family tours.",
  path: "/sri-lanka-tours",
  image: "/images/hero-sri-lanka.jpg",
  imageAlt: "Curated Sri Lanka inbound tour packages across Sigiriya, Ella, Yala and Mirissa",
});

export const revalidate = 60;

export default async function SriLankaToursPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.tours.list({ tourType: "inbound" }),
    queryFn: () => fetchTours({ tourType: "inbound" }),
  });

  return (
    <SiteShell>
      {/* Hero */}
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/hero-sri-lanka.jpg"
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
                { label: "Sri Lanka Tours", href: "/sri-lanka-tours" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Sri Lanka Inbound Department
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Curated Sri Lanka Tours for International Visitors
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              From ancient UNESCO kingdoms and leopard safaris to Ceylon tea
              bungalows, Ayurvedic sanctuaries, and palm-fringed coasts — crafted
              with private chauffeur-guides and handpicked stays.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ToursCatalogView
          tourType="inbound"
          filterMode="category"
          filterOptions={SRI_LANKA_INBOUND_CATEGORIES}
          enquiryType="tour_inbound"
          defaultCurrency="USD"
          customCtaTitle="Design Your Personalised Sri Lanka Journey"
          customCtaSubtitle="Combine any of our 12 tour themes — Wildlife Photography, Honeymoon Luxury, Wellness, Tea Country, or Village Life — into a bespoke island itinerary."
        />
      </HydrationBoundary>

      {/* Featured 12 Sri Lanka Destinations */}
      <section className="border-t border-[#E3D9C8] bg-[#F1EAE0] py-20">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6973F]">
            Island Highlights
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B3B2E] sm:text-4xl">
            12 Featured Sri Lanka Destinations
          </h2>
          <StaggerGrid
            batch
            className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {SRI_LANKA_DESTINATIONS.map((dest) => (
              <div
                key={dest.name}
                className="overflow-hidden rounded-2xl border border-[#E3D9C8] bg-white shadow-xs"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
                  <Image
                    src={dest.image}
                    alt={`${dest.name}, ${dest.region} — ${dest.highlight}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#C6973F]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />{" "}
                    {dest.region}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
                    {dest.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#4E5D57]">
                    {dest.highlight}
                  </p>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <RelatedServicesStrip
        paths={["/experiences", "/vehicles", "/hotels", "/customise-trip"]}
      />
    </SiteShell>
  );
}
