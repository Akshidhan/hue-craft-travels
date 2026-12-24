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
      <div className="relative overflow-hidden bg-[#0B3B2E] text-[#F7F5E9]">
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
                ? "object-cover object-[center_28%] opacity-70"
                : "object-cover object-[center_62%] opacity-40"
            }
          />
          <div
            className="absolute inset-0"
            style={{
              background: closingBanner
                ? "linear-gradient(to bottom, rgba(11,59,46,0.56) 0%, rgba(11,59,46,0.44) 28%, rgba(11,59,46,0.78) 54%, rgba(11,59,46,0.92) 100%)"
                : "linear-gradient(to bottom, rgba(11,59,46,0.76) 0%, rgba(11,59,46,0.85) 55%, rgba(11,59,46,0.94) 100%)",
            }}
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
