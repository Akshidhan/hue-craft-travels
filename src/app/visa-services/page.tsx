import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { VisaHubClient } from "@/components/visa/VisaHubClient";
import { fetchVisaCountries } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";

export const metadata: Metadata = {
  title: "Visa Assistance Services (22 Country Guides)",
  description:
    "Explore visa assistance for Japan, China, Singapore, Malaysia, Thailand, South Korea, India, UAE, Saudi Arabia, Qatar, Oman, Kuwait, UK, France, Germany, Italy, Spain, Switzerland, Australia, New Zealand, USA & Canada.",
};

export const revalidate = 60;

export default async function VisaServicesPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: queryKeys.visas.list({ region: "All", search: "" }),
    queryFn: () => fetchVisaCountries(),
  });

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div data-hero-bg className="absolute inset-0">
            <img
              src="/images/intl-europe.jpg"
              alt=""
              className="h-full w-full object-cover opacity-25"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              Dedicated Visa Desk · Asia · Middle East · Europe · Global
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Global Visa Assistance &amp; Document Support
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Clear checklists, verified official immigration links, appointment
              guidance, and pre-submission document checking across 22 initial
              destination countries.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <VisaHubClient />
      </HydrationBoundary>
    </SiteShell>
  );
}
