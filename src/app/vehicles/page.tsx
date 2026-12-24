import type { Metadata } from "next";
import Image from "next/image";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { VehiclesClient } from "@/components/vehicles/VehiclesClient";
import { fetchVehicles } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cars, Vans & Private Drivers",
  description:
    "Reliable hybrid cars, 4WD SUVs, touring vans, Toyota KDH high-roof vans, minibuses, luxury cars, and 24/7 airport transfers across Sri Lanka.",
  path: "/vehicles",
  image: "/images/vehicle-fleet.jpg",
  imageAlt: "Chauffeur-driven cars, SUVs, KDH vans and airport transfer fleet in Sri Lanka",
});

export const revalidate = 60;

export default async function VehiclesPage() {
  const queryClient = getQueryClient();
  const initialVehicles = await fetchVehicles();
  queryClient.setQueryData(
    queryKeys.vehicles.list({ category: undefined }),
    initialVehicles
  );

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/vehicle-fleet.jpg"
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
                { label: "Cars and vans", href: "/vehicles" },
              ]}
            />
            <p
              data-hero-support
              className="text-body-sm font-medium text-sun-gold"
            >
              Island-wide transport &amp; airport transfers
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              A comfortable <em className="italic text-sun-gold">ride</em>,
              always
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Every car comes with a driver who knows the roads — hybrid sedans,
              4WD SUVs, touring vans, KDH high-roof vans, minibuses, luxury
              cars, and 24/7 airport transfers.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <VehiclesClient initialVehicles={initialVehicles} />
      </HydrationBoundary>

      <RelatedServicesStrip
        paths={[
          "/sri-lanka-tours",
          "/domestic-tours",
          "/hotels",
          "/customise-trip",
        ]}
      />
    </SiteShell>
  );
}
