import { NextResponse, type NextRequest } from "next/server";
import { fetchFaqs } from "@/lib/data/catalog";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") || undefined;
  const faqs = await fetchFaqs(category);
  return NextResponse.json(faqs);
}
