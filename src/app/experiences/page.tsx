import type { Metadata } from "next";
import Image from "next/image";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ExperiencesClient } from "@/components/experiences/ExperiencesClient";
import { fetchExperiences } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Local Sri Lanka Experiences",
  description:
    "Small, local experiences that support village families — tea estate walks, spice cooking, Ceylon cinnamon peeling, wildlife photo safaris, trekking & homestays.",
  path: "/experiences",
  image: "/images/exp-authentic.jpg",
  imageAlt: "Meet the real Sri Lanka — authentic local travel experiences",
});

export const revalidate = 60;

export default async function ExperiencesPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.experiences.list({ category: "all" }),
    queryFn: () => fetchExperiences(),
  });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#F7F5E9]">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/exp-authentic.jpg"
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
                { label: "Experiences", href: "/experiences" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Small, local community experiences
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Meet the <em className="italic text-[#E3B85C]">real</em> Sri Lanka
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
            >
              Meaningful encounters with Sri Lanka&apos;s living traditions —
              supporting village families, spice artisans, tea pluckers, local
              fishermen, and wildlife naturalists.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ExperiencesClient />
      </HydrationBoundary>

      <RelatedServicesStrip
        paths={[
          "/sri-lanka-tours",
          "/domestic-tours",
          "/vehicles",
          "/customise-trip",
        ]}
      />
    </SiteShell>
  );
}
