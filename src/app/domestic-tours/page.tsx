import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ToursCatalogView } from "@/components/tours/ToursCatalogView";
import { DOMESTIC_TOUR_FILTER_GROUPS } from "@/data/tours";
import { fetchTours } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Local Sri Lanka Tours",
  description:
    "Sri Lanka holiday packages for families, couples, honeymooners, school holidays, seniors, corporate outings, and weekend escapes — priced in fixed Sri Lankan Rupees (LKR).",
  path: "/domestic-tours",
  image: "/images/sri-lanka-ella.jpg",
  imageAlt: "Local Sri Lanka holiday packages across Ella, Galle, Sigiriya and Yala",
});

export const revalidate = 60;

export default async function DomesticToursPage() {
  const initialTours = await fetchTours({ tourType: "domestic" });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/sri-lanka-ella.jpg"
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
                { label: "Local tours", href: "/domestic-tours" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Sri Lanka local breaks · Fixed LKR prices
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Local breaks across the{" "}
              <em className="italic text-[#E3B85C]">island</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
            >
              Family getaways, couples&apos; retreats, honeymoon suites, school
              holiday breaks, senior comfort trips, and corporate outings across
              Sri Lanka.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <ToursCatalogView
        tourType="domestic"
        filterMode="category"
        filterGroups={DOMESTIC_TOUR_FILTER_GROUPS}
        initialTours={initialTours}
        enquiryType="tour_domestic"
        defaultCurrency="LKR"
        showPrivateGroupToggle
        customCtaTitle="Plan a private family trip or corporate outing"
        customCtaSubtitle="Need a weekend villa break, school holiday coach trip, or a 100-person office retreat? Request a clear quote in Sri Lankan Rupees (LKR)."
      />

      <RelatedServicesStrip
        paths={["/vehicles", "/hotels", "/experiences", "/customise-trip"]}
      />
    </SiteShell>
  );
}
