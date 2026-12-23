import type { Metadata } from "next";
import Image from "next/image";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { VisaHubClient } from "@/components/visa/VisaHubClient";
import { fetchVisaCountries } from "@/lib/data/catalog";
import { getQueryClient } from "@/lib/get-query-client";
import { queryKeys } from "@/lib/query-keys";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Assistance Services (22 Countries)",
  description:
    "22-country visa guidance from Sri Lanka with official embassy links, checkable document checklists, fees & appointment support for Asia, Europe, Middle East & more.",
  path: "/visa-services",
  image: "/images/intl-europe.jpg",
  imageAlt: "Global visa assistance and 22-country document checklists from Sri Lanka",
});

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
            <Image
              src="/images/intl-europe.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover opacity-25"
            />
          </div>
          <div className="section-container relative z-10 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Visa Services", href: "/visa-services" },
              ]}
            />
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

      <RelatedServicesStrip
        paths={[
          "/international-tours",
          "/flights",
          "/hotels",
          "/customise-trip",
        ]}
      />
    </SiteShell>
  );
}
