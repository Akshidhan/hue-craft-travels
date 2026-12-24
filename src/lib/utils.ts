import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatCurrencyAmount } from "@/lib/currency";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: "USD" | "LKR" = "USD") {
  return formatCurrencyAmount(amount, currency);
}

export function buildWhatsAppUrl(message: string) {
  const rawNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94750189329";
  const cleanNumber = rawNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
