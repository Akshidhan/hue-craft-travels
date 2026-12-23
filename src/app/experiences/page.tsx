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
  title: "Unique Sri Lanka Travel Experiences",
  description:
    "Authentic Sri Lankan village life, clay-pot cooking, tea plantations, Ceylon cinnamon peeling, wildlife photography, trekking, cycling & rural homestays.",
  path: "/experiences",
  image: "/images/exp-authentic.jpg",
  imageAlt: "Discover Sri Lanka Differently authentic travel experiences",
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
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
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
                { label: "Travel Experiences", href: "/experiences" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Authentic Community Experiences
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Discover Sri Lanka Differently
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Meaningful encounters with Sri Lanka&apos;s living traditions —
              supporting rural communities, spice artisans, tea pluckers, local
              fishermen, and conservation naturalists.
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
