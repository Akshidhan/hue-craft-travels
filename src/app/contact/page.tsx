import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { RelatedServicesStrip } from "@/components/common/RelatedServicesStrip";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroChoreography } from "@/components/motion/MotionPrimitives";
import { ContactClient } from "@/components/contact/ContactClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Customer Feedback",
  description:
    "Contact Hue Craft Travels & Tourism in Colombo, Sri Lanka via phone, email, WhatsApp, or enquiry form, or share feedback from your recent journey.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell>
      <HeroChoreography>
        <section className="bg-[#0B3B2E] py-20 text-[#FAF7F2]">
          <div className="section-container max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact Us", href: "/contact" },
              ]}
            />
            <p
              data-hero-support
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]"
            >
              We Are Here to Help
            </p>
            <h1
              data-hero-lead
              className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              Contact Hue Craft Travels &amp; Tourism
            </h1>
            <p
              data-hero-support
              className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base"
            >
              Connect with our Colombo travel consultants for tailor-made tours,
              international flights, visa guidance, hotels, vehicle charters, or
              corporate travel partnerships.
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
