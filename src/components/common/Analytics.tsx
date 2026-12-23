"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA4_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/i;

export function Analytics() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
  const gaId = GA4_ID_PATTERN.test(rawGaId) ? rawGaId : "";
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    try {
      const consent =
        window.localStorage.getItem("elsewhere_cookie_consent_v1") ||
        window.localStorage.getItem("huecraft_cookie_consent_v1");
      if (consent === "accepted") setAllowed(true);
    } catch {
      // Ignore
    }

    function onConsent(event: Event) {
      const custom = event as CustomEvent<{ choice?: string }>;
      setAllowed(custom.detail?.choice === "accepted");
    }

    window.addEventListener("elsewhere:cookie-consent", onConsent);
    window.addEventListener("huecraft:cookie-consent", onConsent);
    return () => {
      window.removeEventListener("elsewhere:cookie-consent", onConsent);
      window.removeEventListener("huecraft:cookie-consent", onConsent);
    };
  }, []);

  if (!gaId || !allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(gaId)}, { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
