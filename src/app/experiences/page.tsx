import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ExperiencesClient } from "@/components/experiences/ExperiencesClient";
import { fetchExperiences } from "@/lib/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Local Sri Lanka Experiences",
  description:
    "Small, local experiences that support village families — tea estate walks, spice cooking, Ceylon cinnamon peeling, wildlife photo safaris, trekking & homestays.",
  path: "/experiences",
  image: "/images/real/exp-cooking.jpg",
  imageAlt: "Meet the real Sri Lanka — authentic local travel experiences",
});

export const revalidate = 60;

export default async function ExperiencesPage() {
  const initialExperiences = await fetchExperiences();

  return (
    <SiteShell>
      <HeroChoreography>
        <section className="relative overflow-hidden bg-forest py-20 text-cream">
          <div data-hero-bg className="absolute inset-0">
            <Image
              src="/images/real/exp-cooking.jpg"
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
              className="text-body-sm font-medium text-sun-gold"
            >
              Small, local community experiences
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              Meet the <em className="italic text-sun-gold">real</em> Sri Lanka
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Meaningful encounters with Sri Lanka&apos;s living traditions —
              supporting village families, spice artisans, tea pluckers, local
              fishermen, and wildlife naturalists.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <ExperiencesClient initialExperiences={initialExperiences} />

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
