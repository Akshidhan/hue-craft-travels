import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Customer Feedback",
  description:
    "Contact Hue Craft Travels & Tourism in Colombo, Sri Lanka via phone, email, WhatsApp, or enquiry form, or share feedback from your journey.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="bg-[#0B3B2E] py-20 text-[#FAF7F2]">
        <div className="section-container max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E0B764]">
            We Are Here to Help
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Contact Hue Craft Travels &amp; Tourism
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
            Connect with our Colombo travel consultants for tailor-made tours,
            international flights, visa guidance, hotels, vehicle charters, or
            corporate travel partnerships.
          </p>
        </div>
      </section>

      <ContactClient />
    </SiteShell>
  );
}
