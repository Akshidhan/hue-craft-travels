import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ContactClient } from "@/components/contact/ContactClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Traveller Reviews",
  description:
    "Contact elsewhere Travels & Tours in Colombo, Sri Lanka via phone, email, WhatsApp, or enquiry form, or share feedback from your recent journey.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="bg-forest py-20 text-cream">
          <div className="section-container max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact", href: "/contact" },
              ]}
            />
            <p
              data-hero-support
              className="text-body-sm font-medium text-sun-gold"
            >
              Colombo travel desk
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-display-sm font-normal leading-display sm:text-display-xl lg:text-display-hero"
            >
              Talk to <em className="italic text-sun-gold">elsewhere</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-body leading-relaxed text-cream/88"
            >
              Connect with our Colombo travel specialists for private tours,
              flights, visa help, hotels, cars and vans, or group travel.
            </p>
          </div>
        </section>
      </HeroChoreography>

      <ContactClient />

      <RelatedServicesStrip
        paths={[
          "/customise-trip",
          "/visa-services",
          "/sri-lanka-tours",
          "/flights",
        ]}
      />
    </SiteShell>
  );
}
