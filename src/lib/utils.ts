import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: "USD" | "LKR" = "USD") {
  if (currency === "LKR") {
    return `LKR ${Math.round(amount).toLocaleString("en-LK")}`;
  }
  return `USD $${Math.round(amount).toLocaleString("en-US")}`;
}

export function buildWhatsAppUrl(message: string) {
  const rawNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94770000000";
  const cleanNumber = rawNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
