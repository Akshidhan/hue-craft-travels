import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/common/WhatsAppFloat";
import { CookieBanner } from "@/components/common/CookieBanner";

interface SiteShellProps {
  children: React.ReactNode;
  /** Optional compact closing CTA placed inside the unified twilight backdrop flowing seamlessly into the Footer. */
  closingBanner?: React.ReactNode;
}

export function SiteShell({ children, closingBanner }: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      {/* Unified Twilight Backdrop — Misty Ceylon tea hills spanning seamlessly across the closing CTA (on Home) and Footer */}
      <div className="relative overflow-hidden bg-forest text-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src="/images/sri-lanka-tea.jpg"
            alt=""
            fill
            sizes="100vw"
            className={
              closingBanner
                ? "object-cover object-tea-closing opacity-70"
                : "object-cover object-tea-footer opacity-40"
            }
          />
          <div
            className={
              closingBanner
                ? "bg-twilight-closing absolute inset-0"
                : "bg-twilight-footer absolute inset-0"
            }
          />
        </div>

        {closingBanner && (
          <div className="relative z-10">{closingBanner}</div>
        )}

        <Footer transparent hasSeamlessTop={Boolean(closingBanner)} />
      </div>

      <WhatsAppFloat />
      <CookieBanner />
    </div>
  );
}
