"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { cn } from "@/lib/utils";
import type { CurrencyCode } from "@/types/domain";

interface CurrencySwitcherProps {
  className?: string;
  compact?: boolean;
}

const OPTIONS: CurrencyCode[] = ["USD", "LKR"];

export function CurrencySwitcher({
  className,
  compact = false,
}: CurrencySwitcherProps) {
  const { currency, setCurrency, usdToLkrRate, rateSource } = useCurrency();

  const rateLabel =
    rateSource === "live"
      ? `Live rate: 1 USD ≈ ${Math.round(usdToLkrRate).toLocaleString("en-LK")} LKR`
      : `Approx. rate: 1 USD ≈ ${Math.round(usdToLkrRate).toLocaleString("en-LK")} LKR`;

  return (
    <div
      role="group"
      aria-label="Select display currency"
      title={rateLabel}
      className={cn(
        "inline-flex items-center rounded-full border border-[#0B3B2E]/15 bg-[#DCE6DF] p-1",
        className
      )}
    >
      {OPTIONS.map((code) => {
        const active = currency === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setCurrency(code)}
            className={cn(
              "press-feedback inline-flex items-center justify-center rounded-full font-sans font-semibold tracking-tight transition-colors",
              compact
                ? "min-h-8 px-2.5 text-xs"
                : "min-h-9 px-3 text-xs sm:text-sm",
              active
                ? "bg-[#0B3B2E] text-[#F7F5E9]"
                : "text-[#14231C]/80 hover:text-[#0B3B2E]"
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
