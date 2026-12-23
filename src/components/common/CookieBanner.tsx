"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "elsewhere_cookie_consent_v1";
const LEGACY_STORAGE_KEY = "huecraft_cookie_consent_v1";
const HAS_ANALYTICS = Boolean(process.env.NEXT_PUBLIC_GA_ID);

function notifyBannerVisibility(open: boolean) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("elsewhere:cookie-banner", { detail: { open } })
    );
  }
}

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("elsewhere:open-cookie-banner"));
        }
      }}
      className="transition-colors hover:text-white"
    >
      Cookie Preferences
    </button>
  );
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
        notifyBannerVisibility(true);
      }
    } catch {
      // Ignore storage restrictions
    }

    function handleReopen() {
      setVisible(true);
      notifyBannerVisibility(true);
    }

    window.addEventListener("elsewhere:open-cookie-banner", handleReopen);
    return () => {
      window.removeEventListener("elsewhere:open-cookie-banner", handleReopen);
      notifyBannerVisibility(false);
    };
  }, []);

  function respond(choice: "accepted" | "essential") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(
        new CustomEvent("elsewhere:cookie-consent", { detail: { choice } })
      );
      window.dispatchEvent(
        new CustomEvent("huecraft:cookie-consent", { detail: { choice } })
      );
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    notifyBannerVisibility(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and data protection notice"
      className="banner-enter fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#C9D6CE] bg-white p-4 shadow-xl sm:left-6 sm:right-auto sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Cookie
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3B2E]"
            aria-hidden="true"
          />
          <p className="text-[14px] leading-relaxed text-[#14231C]/80">
            {HAS_ANALYTICS
              ? "We use essential cookies for travel enquiries and optional analytics cookies with your permission."
              : "We use essential cookies for travel enquiries. Optional analytics are only enabled when configured and accepted."}{" "}
            Read our{" "}
            <Link
              href="/legal/cookie-policy"
              className="font-semibold text-[#0B3B2E] underline"
            >
              Cookie &amp; Data Protection Notice
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => respond("essential")}
            className="press-feedback min-h-11 rounded-full border border-[#0B3B2E] px-4 py-2 text-[14px] font-semibold text-[#0B3B2E] hover:bg-[#DCE6DF]"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => respond("accepted")}
            className="press-feedback min-h-11 rounded-full bg-[#0B3B2E] px-4 py-2 text-[14px] font-semibold text-[#F7F5E9] hover:bg-[#0e4a3a]"
          >
            Accept all
          </button>
        </div>
      </div>
    </aside>
  );
}
