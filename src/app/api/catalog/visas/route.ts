import { NextResponse, type NextRequest } from "next/server";
import { fetchVisaCountries } from "@/lib/data/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const visas = await fetchVisaCountries({
    region: searchParams.get("region") || undefined,
    search: searchParams.get("search") || undefined,
  });

  return NextResponse.json(visas);
}
