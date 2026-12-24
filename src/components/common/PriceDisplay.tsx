"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatCurrencyAmount } from "@/lib/currency";
import { cn } from "@/lib/utils";
import type { CurrencyCode } from "@/types/domain";

interface PriceDisplayProps {
  amount: number;
  baseCurrency?: CurrencyCode;
  /** When true, always shows the fixed baseCurrency amount without FX fluctuation (used for Local tours & Vehicles). */
  fixed?: boolean;
  suffix?: string;
  className?: string;
}

export function PriceDisplay({
  amount,
  baseCurrency = "USD",
  fixed = false,
  suffix,
  className,
}: PriceDisplayProps) {
  const { currency, formatPrice, usdToLkrRate, rateSource } = useCurrency();
  const formatted = fixed
    ? formatCurrencyAmount(amount, baseCurrency)
    : formatPrice(amount, baseCurrency);

  const conversionHint =
    !fixed && currency !== baseCurrency
      ? `Converted ${rateSource === "live" ? "at live rate " : ""}(1 USD ≈ ${Math.round(usdToLkrRate).toLocaleString("en-LK")} LKR)`
      : undefined;

  return (
    <span title={conversionHint} className={cn("tabular-nums", className)}>
      {formatted}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}
