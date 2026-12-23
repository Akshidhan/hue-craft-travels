import type { CurrencyCode } from "@/types/domain";

export const DEFAULT_USD_TO_LKR_RATE = 300;
export const CURRENCY_STORAGE_KEY = "elsewhere_currency";

export interface ExchangeRatePayload {
  base: "USD";
  target: "LKR";
  rate: number;
  updatedAt: string;
  source: "live" | "fallback";
}

/**
 * Pure conversion between USD and LKR using the current USD -> LKR rate.
 * Guards against invalid or out-of-range rates by falling back safely.
 */
export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  usdToLkrRate: number = DEFAULT_USD_TO_LKR_RATE
): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  if (from === to) return amount;

  const safeRate =
    Number.isFinite(usdToLkrRate) && usdToLkrRate > 50 && usdToLkrRate < 2000
      ? usdToLkrRate
      : DEFAULT_USD_TO_LKR_RATE;

  if (from === "USD" && to === "LKR") {
    // Round converted LKR to nearest 100 for clean retail pricing (e.g., LKR 19,500)
    const raw = amount * safeRate;
    return raw >= 1000 ? Math.round(raw / 100) * 100 : Math.round(raw);
  }

  // LKR -> USD rounded to nearest whole dollar
  return Math.round(amount / safeRate);
}

/**
 * Formats an amount in clean elsewhere Travels & Tours typography:
 * - USD: "USD 1,180"
 * - LKR: "LKR 19,500"
 */
export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode = "USD"
): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (currency === "LKR") {
    return `LKR ${safe.toLocaleString("en-LK")}`;
  }
  return `USD ${safe.toLocaleString("en-US")}`;
}

/**
 * Resolves a vehicle's canonical USD daily rate, falling back cleanly to
 * converting legacy daily_rate_lkr rows if daily_rate_usd hasn't been populated yet.
 */
export function getVehicleUsdRate(vehicle: {
  daily_rate_usd?: number | null;
  daily_rate_lkr: number;
}): number {
  if (
    typeof vehicle.daily_rate_usd === "number" &&
    Number.isFinite(vehicle.daily_rate_usd) &&
    vehicle.daily_rate_usd > 0
  ) {
    return vehicle.daily_rate_usd;
  }
  return convertCurrency(
    vehicle.daily_rate_lkr,
    "LKR",
    "USD",
    DEFAULT_USD_TO_LKR_RATE
  );
}
