"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    try {
      const consent = window.localStorage.getItem("huecraft_cookie_consent_v1");
      if (consent === "accepted") setAllowed(true);
    } catch {
      // Ignore
    }

    function onConsent(event: Event) {
      const custom = event as CustomEvent<{ choice?: string }>;
      setAllowed(custom.detail?.choice === "accepted");
    }

    window.addEventListener("huecraft:cookie-consent", onConsent);
    return () =>
      window.removeEventListener("huecraft:cookie-consent", onConsent);
  }, []);

  if (!gaId || !allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
