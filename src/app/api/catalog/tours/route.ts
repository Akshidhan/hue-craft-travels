import { NextResponse, type NextRequest } from "next/server";
import { fetchTours } from "@/lib/data/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tours = await fetchTours({
    tourType: searchParams.get("tourType") || undefined,
    destination: searchParams.get("destination") || undefined,
    category: searchParams.get("category") || undefined,
    featured: searchParams.get("featured") === "true" ? true : undefined,
  });

  return NextResponse.json(tours);
}
