import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { VehiclesClient } from "@/components/vehicles/VehiclesClient";
import { fetchVehicles } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";

export const metadata: Metadata = {
  title: "Vehicle Rental & Chauffeur Fleet Services",
  description:
    "Rent reliable Cars, SUVs, Vans, Toyota KDH High-Roof vehicles, Minibuses, Luxury cars, and 24/7 Bandaranaike Airport transfers across Sri Lanka.",
};

export const revalidate = 60;

export default async function VehiclesPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.vehicles.list({ category: "all" }),
    queryFn: () => fetchVehicles(),
  });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <img
              src="/images/vehicle-fleet.jpg"
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Island-Wide Transport &amp; Transfers
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Vehicle Rental &amp; Chauffeur Services
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Well-maintained cars, SUVs, vans, KDH vehicles, minibuses, luxury
              sedans, and punctual airport transfer fleets managed with trusted
              Sri Lankan transport partners.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <VehiclesClient />
      </HydrationBoundary>
    </SiteShell>
  );
}
