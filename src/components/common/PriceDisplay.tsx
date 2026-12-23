"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { cn } from "@/lib/utils";
import type { CurrencyCode } from "@/types/domain";

interface PriceDisplayProps {
  amount: number;
  baseCurrency?: CurrencyCode;
  suffix?: string;
  className?: string;
}

export function PriceDisplay({
  amount,
  baseCurrency = "USD",
  suffix,
  className,
}: PriceDisplayProps) {
  const { currency, formatPrice, usdToLkrRate, rateSource } = useCurrency();
  const formatted = formatPrice(amount, baseCurrency);

  const conversionHint =
    currency !== baseCurrency
      ? `Converted ${rateSource === "live" ? "at live rate " : ""}(1 USD ≈ ${Math.round(usdToLkrRate).toLocaleString("en-LK")} LKR)`
      : undefined;

  return (
    <span
      title={conversionHint}
      className={cn("tabular-nums", className)}
    >
      {formatted}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}
