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
      <section className="bg-[#0B3B2E] py-16 text-[#FAF7F2]">
        <div className="section-container max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E0B764]">
            {siteConfig.brandName} · Legal &amp; Compliance
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-xs text-[#FAF7F2]/70">
            Last updated: {updated}
          </p>
        </div>
      </section>

      <article className="section-container max-w-4xl py-14">
        <div className="space-y-6 rounded-3xl border border-[#E3D9C8] bg-white p-8 text-sm leading-relaxed text-[#4E5D57] sm:p-10 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#0B3B2E] [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </SiteShell>
  );
}
