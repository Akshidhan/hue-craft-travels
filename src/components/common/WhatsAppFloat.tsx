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
        "fixed bottom-20 right-5 z-40 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-forest px-5 py-3 text-body-sm font-semibold text-cream shadow-lg shadow-forest/25 ring-1 ring-sun-gold/40 transition-motion-bg duration-240 ease-out hover:bg-forest-hover active:scale-97 motion-reduce:transition-none sm:bottom-24 sm:right-6",
        bannerOpen
          ? "-translate-y-44 sm:-translate-y-24 lg:translate-y-0"
          : "translate-y-0"
      )}
    >
      <MessageCircle className="h-5 w-5 text-sun-gold" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
