import { NextResponse } from "next/server";
import {
  fetchInternationalDestinations,
  fetchSriLankaCategories,
  fetchSriLankaCategoryPlaces,
  fetchSriLankaDestinations,
} from "@/lib/data/catalog";

export async function GET() {
  const [international, sriLanka, categories, categoryPlaces] =
    await Promise.all([
      fetchInternationalDestinations(),
      fetchSriLankaDestinations(),
      fetchSriLankaCategories(),
      fetchSriLankaCategoryPlaces(),
    ]);

  return NextResponse.json({
    international,
    sriLanka,
    categories,
    categoryPlaces,
  });
}
