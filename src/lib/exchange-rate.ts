import {
  DEFAULT_USD_TO_LKR_RATE,
  type ExchangeRatePayload,
} from "@/lib/currency";

function isPlausibleLkrRate(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value > 100 &&
    value < 1500
  );
}

async function fetchFromPrimaryApi(): Promise<ExchangeRatePayload | null> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: { LKR?: number };
    };
    const rate = json?.rates?.LKR;
    if (json?.result === "success" && isPlausibleLkrRate(rate)) {
      return {
        base: "USD",
        target: "LKR",
        rate: Number(rate.toFixed(2)),
        updatedAt: json.time_last_update_utc || new Date().toISOString(),
        source: "live",
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchFromSecondaryApi(): Promise<ExchangeRatePayload | null> {
  try {
    const res = await fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
        headers: { Accept: "application/json" },
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      date?: string;
      usd?: { lkr?: number };
    };
    const rate = json?.usd?.lkr;
    if (isPlausibleLkrRate(rate)) {
      return {
        base: "USD",
        target: "LKR",
        rate: Number(rate.toFixed(2)),
        updatedAt: json.date
          ? new Date(json.date).toISOString()
          : new Date().toISOString(),
        source: "live",
      };
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fetches the live USD -> LKR rate on the server (cached hourly via Next.js fetch cache).
 * Passed into CurrencyProvider from RootLayout so LKR prices never jump after hydration.
 */
export async function getLiveExchangeRate(): Promise<ExchangeRatePayload> {
  return (
    (await fetchFromPrimaryApi()) ??
    (await fetchFromSecondaryApi()) ?? {
      base: "USD",
      target: "LKR",
      rate: DEFAULT_USD_TO_LKR_RATE,
      updatedAt: new Date().toISOString(),
      source: "fallback",
    }
  );
}
