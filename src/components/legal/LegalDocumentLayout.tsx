import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/i18n/en";

export function LegalDocumentLayout({
  title,
  updated = "December 2026",
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <section className="bg-[#0B3B2E] py-16 text-[#F7F5E9]">
        <div className="section-container max-w-4xl">
          <p className="text-sm font-medium text-[#E3B85C]">
            {siteConfig.brandName} · Legal &amp; Compliance
          </p>
          <h1 className="mt-2 font-display text-4xl font-normal sm:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-xs text-[#F7F5E9]/70">
            Last updated: {updated}
          </p>
        </div>
      </section>

      <article className="section-container max-w-4xl py-14">
        <div className="space-y-6 rounded-3xl border border-[#C9D6CE] bg-white p-8 text-sm leading-relaxed text-[#14231C]/80 sm:p-10 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-[#0B3B2E] [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </SiteShell>
  );
}
