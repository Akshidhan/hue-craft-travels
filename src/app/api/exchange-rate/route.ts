import { NextResponse } from "next/server";
import {
  DEFAULT_USD_TO_LKR_RATE,
  type ExchangeRatePayload,
} from "@/lib/currency";

export const revalidate = 3600;

function isPlausibleLkrRate(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 100 && value < 1500;
}

async function fetchFromPrimaryApi(): Promise<ExchangeRatePayload | null> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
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
        signal: AbortSignal.timeout(4000),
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

export async function GET() {
  const payload =
    (await fetchFromPrimaryApi()) ??
    (await fetchFromSecondaryApi()) ?? {
      base: "USD" as const,
      target: "LKR" as const,
      rate: DEFAULT_USD_TO_LKR_RATE,
      updatedAt: new Date().toISOString(),
      source: "fallback" as const,
    };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
