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
  title: "Visa Help (22 Countries)",
  description:
    "22-country visa guidance from Sri Lanka with official embassy links, clear document checklists, government fees & appointment help for Asia, Europe & beyond.",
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
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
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
                { label: "Visa help", href: "/visa-services" },
              ]}
            />
            <p
              data-hero-support
              className="text-body-sm font-medium text-sun-gold"
            >
              Asia · Middle East · Europe · Global
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              Visa help for 22{" "}
              <em className="italic text-sun-gold">countries</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Clear checklists, official embassy links, appointment guidance,
              and careful form checks. The embassy always makes the final
              decision.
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
