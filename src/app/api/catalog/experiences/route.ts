import { NextResponse, type NextRequest } from "next/server";
import { fetchExperiences } from "@/lib/data/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const experiences = await fetchExperiences({
    category: searchParams.get("category") || undefined,
    featured: searchParams.get("featured") === "true" ? true : undefined,
  });
  return NextResponse.json(experiences);
}
