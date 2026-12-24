import { NextResponse } from "next/server";
import { getLiveExchangeRate } from "@/lib/exchange-rate";

export const revalidate = 3600;

export async function GET() {
  const payload = await getLiveExchangeRate();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
