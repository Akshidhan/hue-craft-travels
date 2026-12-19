"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "huecraft_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  function respond(choice: "accepted" | "essential") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and data protection notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#E3D9C8] bg-white p-4 shadow-2xl sm:left-6 sm:right-auto sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-[#C6973F]" />
          <p className="text-xs leading-relaxed text-[#4E5D57]">
            We use essential cookies for secure travel enquiries and optional
            analytics cookies to improve your browsing experience. Read our{" "}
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
            className="rounded-full border border-[#E3D9C8] px-3.5 py-2 text-xs font-medium text-[#4E5D57] transition hover:bg-[#FAF7F2]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => respond("accepted")}
            className="rounded-full bg-[#0B3B2E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#125442]"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
