import { NextResponse, type NextRequest } from "next/server";
import { fetchVehicles } from "@/lib/data/catalog";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") || undefined;
  const vehicles = await fetchVehicles({ category });
  return NextResponse.json(vehicles);
}
