import { describe, expect, it } from "vitest";
import {
  DEFAULT_USD_TO_LKR_RATE,
  convertCurrency,
  formatCurrencyAmount,
  getVehicleUsdRate,
} from "./currency";

describe("Currency Conversion & Formatting (USD <-> LKR)", () => {
  it("converts USD to LKR and rounds retail prices cleanly to the nearest 100 LKR", () => {
    expect(convertCurrency(65, "USD", "LKR", 300)).toBe(19500);
    expect(convertCurrency(100, "USD", "LKR", 297.4)).toBe(29700);
    expect(convertCurrency(1180, "USD", "LKR", 302.6)).toBe(357100);
    // Small amounts below 1000 LKR round to nearest whole rupee
    expect(convertCurrency(2, "USD", "LKR", 301.4)).toBe(603);
  });

  it("converts LKR to USD rounded to the nearest whole dollar", () => {
    expect(convertCurrency(19500, "LKR", "USD", 300)).toBe(65);
    expect(convertCurrency(44000, "LKR", "USD", 300)).toBe(147);
  });

  it("returns original amount for same-currency calls and 0 for invalid amounts", () => {
    expect(convertCurrency(1180, "USD", "USD", 305)).toBe(1180);
    expect(convertCurrency(48500, "LKR", "LKR", 305)).toBe(48500);
    expect(convertCurrency(0, "USD", "LKR", 300)).toBe(0);
    expect(convertCurrency(-50, "USD", "LKR", 300)).toBe(0);
    expect(convertCurrency(Number.NaN, "USD", "LKR", 300)).toBe(0);
  });

  it("falls back safely to DEFAULT_USD_TO_LKR_RATE when an exchange rate is out of bounds", () => {
    expect(convertCurrency(100, "USD", "LKR", 0)).toBe(
      100 * DEFAULT_USD_TO_LKR_RATE
    );
    expect(convertCurrency(100, "USD", "LKR", 99999)).toBe(
      100 * DEFAULT_USD_TO_LKR_RATE
    );
    expect(convertCurrency(100, "USD", "LKR", Number.NaN)).toBe(
      100 * DEFAULT_USD_TO_LKR_RATE
    );
  });

  it("formats USD and LKR amounts cleanly", () => {
    expect(formatCurrencyAmount(1180, "USD")).toBe("USD 1,180");
    expect(formatCurrencyAmount(19500, "LKR")).toBe("LKR 19,500");
    expect(formatCurrencyAmount(Number.NaN, "USD")).toBe("USD 0");
  });

  it("resolves canonical vehicle USD rates with fallback from legacy LKR rows", () => {
    expect(
      getVehicleUsdRate({ daily_rate_usd: 103, daily_rate_lkr: 31000 })
    ).toBe(103);
    expect(
      getVehicleUsdRate({ daily_rate_usd: null, daily_rate_lkr: 19500 })
    ).toBe(65);
    expect(
      getVehicleUsdRate({ daily_rate_usd: 0, daily_rate_lkr: 30000 })
    ).toBe(100);
  });
});
