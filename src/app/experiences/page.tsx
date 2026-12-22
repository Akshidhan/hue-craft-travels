import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ExperiencesClient } from "@/components/experiences/ExperiencesClient";
import { fetchExperiences } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";

export const metadata: Metadata = {
  title: "Discover Sri Lanka Differently — Unique Travel Experiences",
  description:
    "Authentic Sri Lankan village life, clay-pot cooking classes, tea plantations, Ceylon cinnamon peeling, wildlife photography, birdwatching, trekking, cycling & rural homestays.",
};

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
            <img
              src="/images/exp-authentic.jpg"
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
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
    </SiteShell>
  );
}
