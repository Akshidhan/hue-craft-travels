import { NextResponse } from "next/server";
import { fetchTestimonials } from "@/lib/data/catalog";

export async function GET() {
  const testimonials = await fetchTestimonials();
  return NextResponse.json(testimonials);
}
