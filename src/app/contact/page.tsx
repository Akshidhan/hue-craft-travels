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
        <section className="bg-[#0B3B2E] py-20 text-[#F7F5E9]">
          <div className="section-container max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact", href: "/contact" },
              ]}
            />
            <p
              data-hero-support
              className="text-[15px] font-medium text-[#E3B85C]"
            >
              Colombo travel desk
            </p>
            <h1
              data-hero-lead
              className="mt-2 font-display text-[44px] font-normal leading-[1.04] sm:text-[64px] lg:text-[76px]"
            >
              Talk to <em className="italic text-[#E3B85C]">elsewhere</em>
            </h1>
            <p
              data-hero-support
              className="mt-4 text-[17px] leading-relaxed text-[#F7F5E9]/88"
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
