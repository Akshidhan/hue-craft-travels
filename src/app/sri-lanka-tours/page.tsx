import type { Metadata } from "next";
import Image from "next/image";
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
  SRI_LANKA_INBOUND_FILTER_GROUPS,
} from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sri Lanka Tours",
  description:
    "Explore Sri Lanka with local chauffeur-guides — cultural kingdoms, wildlife safaris, tea country, beaches, wellness, village life, and family tours.",
  path: "/sri-lanka-tours",
  image: "/images/real/sigiriya.jpg",
  imageAlt: "Private Sri Lanka tour packages across Sigiriya, Ella, Yala and Mirissa",
});

export const revalidate = 60;

export default async function SriLankaToursPage() {
  const initialTours = await fetchTours({ tourType: "inbound" });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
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
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Sri Lanka tours
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              See the island{" "}
              <em className="italic text-[#E3B85C]">properly</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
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
        customCtaSubtitle="Combine cultural kingdoms, wildlife photography, honeymoon luxury, wellness, tea country, or village life into a bespoke route."
      />

      <section className="border-t border-[#C9D6CE] bg-[#DCE6DF] py-20">
        <div className="section-container">
          <p className="text-[14px] font-medium text-[#0B3B2E]">
            Island highlights
          </p>
          <h2 className="mt-1.5 font-display text-[34px] font-normal leading-[1.08] text-[#0B3B2E] sm:text-[44px] lg:text-[52px]">
            12 Sri Lanka <em className="italic">destinations</em>
          </h2>
          <StaggerGrid
            batch
            className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {SRI_LANKA_DESTINATIONS.map((dest) => (
              <div
                key={dest.name}
                className="overflow-hidden rounded-2xl border border-[#C9D6CE] bg-white"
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
                <div className="p-5">
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0B3B2E]">
                    <MapPin className="h-3.5 w-3.5 text-[#C6923C]" aria-hidden="true" />{" "}
                    {dest.region}
                  </span>
                  <h3 className="mt-1 font-sans text-[22px] font-bold text-[#0B3B2E]">
                    {dest.name}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#14231C]/75">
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
