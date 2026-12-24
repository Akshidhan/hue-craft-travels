"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CURRENCY_STORAGE_KEY,
  DEFAULT_USD_TO_LKR_RATE,
  convertCurrency,
  formatCurrencyAmount,
  type ExchangeRatePayload,
} from "@/lib/currency";
import type { CurrencyCode } from "@/types/domain";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  usdToLkrRate: number;
  rateSource: "live" | "fallback";
  isRateLoading: boolean;
  convert: (amount: number, fromCurrency?: CurrencyCode) => number;
  formatPrice: (amount: number, fromCurrency?: CurrencyCode) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

async function fetchExchangeRate(): Promise<ExchangeRatePayload> {
  const res = await fetch("/api/exchange-rate");
  if (!res.ok) {
    return {
      base: "USD",
      target: "LKR",
      rate: DEFAULT_USD_TO_LKR_RATE,
      updatedAt: new Date().toISOString(),
      source: "fallback",
    };
  }
  return res.json();
}

export function CurrencyProvider({
  children,
  initialRate,
}: {
  children: ReactNode;
  initialRate?: ExchangeRatePayload;
}) {
  // Always start in USD during SSR so initial HTML hydrates cleanly with zero mismatch
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === "USD" || saved === "LKR") {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage access errors in private contexts
    }
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const { data, isLoading } = useQuery({
    queryKey: ["exchange-rate", "USD", "LKR"],
    queryFn: fetchExchangeRate,
    initialData: initialRate,
    staleTime: 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
    retry: 1,
  });

  const usdToLkrRate =
    data?.rate ?? initialRate?.rate ?? DEFAULT_USD_TO_LKR_RATE;
  const rateSource = data?.source ?? initialRate?.source ?? "fallback";

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      usdToLkrRate,
      rateSource,
      isRateLoading: isLoading,
      convert: (amount: number, fromCurrency: CurrencyCode = "USD") =>
        convertCurrency(amount, fromCurrency, currency, usdToLkrRate),
      formatPrice: (amount: number, fromCurrency: CurrencyCode = "USD") => {
        const converted = convertCurrency(
          amount,
          fromCurrency,
          currency,
          usdToLkrRate
        );
        return formatCurrencyAmount(converted, currency);
      },
    }),
    [currency, setCurrency, usdToLkrRate, rateSource, isLoading]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: "USD",
      setCurrency: () => {},
      usdToLkrRate: DEFAULT_USD_TO_LKR_RATE,
      rateSource: "fallback",
      isRateLoading: false,
      convert: (amount: number, fromCurrency: CurrencyCode = "USD") =>
        convertCurrency(amount, fromCurrency, "USD", DEFAULT_USD_TO_LKR_RATE),
      formatPrice: (amount: number, fromCurrency: CurrencyCode = "USD") =>
        formatCurrencyAmount(
          convertCurrency(amount, fromCurrency, "USD", DEFAULT_USD_TO_LKR_RATE),
          "USD"
        ),
    };
  }
  return ctx;
}
