"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { siteConfig } from "@/i18n/en";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    function onBannerEvent(event: Event) {
      const custom = event as CustomEvent<{ open?: boolean }>;
      setBannerOpen(Boolean(custom.detail?.open));
    }
    window.addEventListener("elsewhere:cookie-banner", onBannerEvent);
    return () =>
      window.removeEventListener("elsewhere:cookie-banner", onBannerEvent);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const message = `Hello ${siteConfig.brandName}, I am browsing ${pathname} and would like assistance from your travel team.`;

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with elsewhere Travels & Tours on WhatsApp"
      className={cn(
        "fixed bottom-20 right-5 z-40 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#0B3B2E] px-5 py-3 text-[15px] font-semibold text-[#F7F5E9] shadow-lg shadow-[#0B3B2E]/25 ring-1 ring-[#E3B85C]/40 transition-[transform,background-color] duration-[240ms] ease-[var(--ease-out)] hover:bg-[#0e4a3a] active:scale-[0.97] motion-reduce:transition-none sm:bottom-24 sm:right-6",
        bannerOpen
          ? "-translate-y-44 sm:-translate-y-24 lg:translate-y-0"
          : "translate-y-0"
      )}
    >
      <MessageCircle className="h-5 w-5 text-[#E3B85C]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
