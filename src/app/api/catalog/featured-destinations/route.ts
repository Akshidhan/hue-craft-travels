import { NextResponse } from "next/server";
import { fetchFeaturedDestinations } from "@/lib/data/catalog";

export async function GET() {
  const destinations = await fetchFeaturedDestinations();
  return NextResponse.json(destinations);
}
