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
    window.addEventListener("huecraft:cookie-banner", onBannerEvent);
    return () =>
      window.removeEventListener("huecraft:cookie-banner", onBannerEvent);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const message = `Hello ${siteConfig.brandName}, I am browsing ${pathname} and would like assistance from your travel team.`;

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hue Craft on WhatsApp"
      className={cn(
        "fixed right-5 z-40 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0B3B2E]/20 transition-colors hover:bg-[#166534] motion-reduce:transition-none",
        bannerOpen ? "bottom-36 lg:bottom-5" : "bottom-5"
      )}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
