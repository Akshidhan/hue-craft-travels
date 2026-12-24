import { createClient } from "@supabase/supabase-js";
import { SEED_TOURS } from "../src/data/tours.ts";
import { SEED_VISA_COUNTRIES } from "../src/data/visa-countries.ts";
import { SEED_FEATURED_DESTINATIONS } from "../src/data/featured-destinations.ts";
import {
  SEED_INTERNATIONAL_DESTINATIONS,
  SEED_SRI_LANKA_CATEGORIES,
  SEED_SRI_LANKA_CATEGORY_PLACES,
  SEED_SRI_LANKA_DESTINATIONS,
} from "../src/data/destinations-catalogue.ts";
import {
  SEED_EXPERIENCES,
  SEED_FAQS,
  SEED_TESTIMONIALS,
  SEED_VEHICLES,
} from "../src/data/vehicles-experiences.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY. Make sure SUPABASE_SECRET_KEY is set in .env.local."
  );
  process.exit(1);
}

const supabase = createClient(url, secretKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const INITIAL_SUPPLIERS = [
  {
    name: "Ceylon Executive Fleet Partners",
    category: "vehicle",
    contact_person: "Ruwan Jayasinghe",
    email: "dispatch@ceylonexecutivefleet.lk",
    phone: "+94 77 210 4400",
    location: "Colombo & Katunayake (BIA)",
    notes: "Primary partner for luxury sedans, Prado SUVs, and 24/7 airport transfers.",
    is_active: true,
  },
  {
    name: "Lanka Heritage Touring Coaches",
    category: "vehicle",
    contact_person: "Nuwan Fernando",
    email: "ops@lankaheritagetours.lk",
    phone: "+94 71 450 8820",
    location: "Negombo & Colombo",
    notes: "Primary partner for Toyota KDH High-Roof vans, HiAce vans, and Rosa minibuses.",
    is_active: true,
  },
  {
    name: "Serendib Boutique Collection",
    category: "hotel",
    contact_person: "Anushka De Silva",
    email: "reservations@serendibcollection.lk",
    phone: "+94 11 268 9000",
    location: "Sigiriya, Ella & Galle",
    notes: "Contracted boutique hotels, tea bungalows, and coastal pool villas.",
    is_active: true,
  },
];

async function run() {
  console.log("Seeding elsewhere Travels & Tours catalog into Supabase...");

  // 1. Suppliers (idempotent check by name)
  const { data: existingSuppliers } = await supabase
    .from("suppliers")
    .select("id, name");
  const existingSupplierMap = new Map(
    (existingSuppliers ?? []).map((s) => [s.name, s.id])
  );

  const supplierIds: number[] = [];
  for (const sup of INITIAL_SUPPLIERS) {
    if (existingSupplierMap.has(sup.name)) {
      supplierIds.push(existingSupplierMap.get(sup.name)!);
    } else {
      const { data, error } = await supabase
        .from("suppliers")
        .insert(sup)
        .select("id")
        .single();
      if (error) throw new Error(`Suppliers insert error: ${error.message}`);
      supplierIds.push(data.id);
    }
  }
  console.log(`✓ Suppliers ready (${supplierIds.length})`);

  // 2. Tour packages (upsert by slug)
  const tourRows = SEED_TOURS.map(({ id: _id, ...rest }) => rest);
  const { error: tourErr } = await supabase
    .from("tour_packages")
    .upsert(tourRows, { onConflict: "slug" });
  if (tourErr) throw new Error(`Tour packages upsert error: ${tourErr.message}`);
  console.log(`✓ Tour packages seeded (${tourRows.length})`);

  // 3. Visa countries (upsert by slug)
  const visaRows = SEED_VISA_COUNTRIES.map(({ id: _id, ...rest }) => rest);
  const { error: visaErr } = await supabase
    .from("visa_countries")
    .upsert(visaRows, { onConflict: "slug" });
  if (visaErr) throw new Error(`Visa countries upsert error: ${visaErr.message}`);
  console.log(`✓ Visa countries seeded (${visaRows.length})`);

  // 4. Vehicles (upsert by slug, linking real supplier IDs)
  const vehicleRows = SEED_VEHICLES.map(({ id: _id, supplier_id, ...rest }) => ({
    ...rest,
    supplier_id:
      supplier_id === 2
        ? (supplierIds[1] ?? supplierIds[0] ?? null)
        : (supplierIds[0] ?? null),
  }));
  const { error: vehicleErr } = await supabase
    .from("vehicles")
    .upsert(vehicleRows, { onConflict: "slug" });
  if (vehicleErr) throw new Error(`Vehicles upsert error: ${vehicleErr.message}`);
  console.log(`✓ Vehicles seeded (${vehicleRows.length})`);

  // 5. Experiences (upsert by slug)
  const expRows = SEED_EXPERIENCES.map(({ id: _id, ...rest }) => rest);
  const { error: expErr } = await supabase
    .from("experiences")
    .upsert(expRows, { onConflict: "slug" });
  if (expErr) throw new Error(`Experiences upsert error: ${expErr.message}`);
  console.log(`✓ Unique travel experiences seeded (${expRows.length})`);

  // 6. Testimonials: do not auto-seed placeholder reviews; unpublish legacy sample rows if present
  const sampleNames = SEED_TESTIMONIALS.map((t) => t.customer_name);
  await supabase
    .from("testimonials")
    .update({ is_approved: false })
    .in("customer_name", sampleNames);
  console.log("✓ Sample placeholder testimonials hidden (awaiting real client reviews)");

  // 7. FAQs: insert if empty, and refresh FAQ #4 pricing wording
  const { data: existingFaqs } = await supabase
    .from("faqs")
    .select("id, sort_order");
  if (!existingFaqs || existingFaqs.length === 0) {
    const faqRows = SEED_FAQS.map(({ id: _id, ...rest }) => rest);
    const { error: faqErr } = await supabase.from("faqs").insert(faqRows);
    if (faqErr) throw new Error(`FAQs insert error: ${faqErr.message}`);
    console.log(`✓ FAQs seeded (${faqRows.length})`);
  } else {
    const pricingFaq = SEED_FAQS.find((f) => f.sort_order === 4);
    if (pricingFaq) {
      await supabase
        .from("faqs")
        .update({
          question: pricingFaq.question,
          answer: pricingFaq.answer,
        })
        .eq("sort_order", 4);
    }
    console.log(`✓ FAQs synced (${existingFaqs.length})`);
  }

  // 8. Featured Destinations (upsert by slug)
  const featuredRows = SEED_FEATURED_DESTINATIONS.map(({ id: _id, ...rest }) => rest);
  const { error: featErr } = await supabase
    .from("featured_destinations")
    .upsert(featuredRows, { onConflict: "slug" });
  if (featErr) {
    throw new Error(`Featured destinations upsert error: ${featErr.message}`);
  }
  console.log(`✓ Featured destinations seeded (${featuredRows.length})`);

  // 9. International Destinations — 6 Continents (upsert by slug)
  const intlDestRows = SEED_INTERNATIONAL_DESTINATIONS.map(
    ({ id: _id, ...rest }) => rest
  );
  const { error: intlDestErr } = await supabase
    .from("international_destinations")
    .upsert(intlDestRows, { onConflict: "slug" });
  if (intlDestErr) {
    throw new Error(
      `International destinations upsert error: ${intlDestErr.message}`
    );
  }
  console.log(`✓ International destinations seeded (${intlDestRows.length})`);

  // 10. Sri Lanka Destinations — 9 Provinces (upsert by slug)
  const slDestRows = SEED_SRI_LANKA_DESTINATIONS.map(
    ({ id: _id, ...rest }) => rest
  );
  const { error: slDestErr } = await supabase
    .from("sri_lanka_destinations")
    .upsert(slDestRows, { onConflict: "slug" });
  if (slDestErr) {
    throw new Error(`Sri Lanka destinations upsert error: ${slDestErr.message}`);
  }
  console.log(`✓ Sri Lanka province destinations seeded (${slDestRows.length})`);

  // 11. Sri Lanka 18 Categories (upsert by slug)
  const slCatRows = SEED_SRI_LANKA_CATEGORIES.map(
    ({ id: _id, ...rest }) => rest
  );
  const { error: slCatErr } = await supabase
    .from("sri_lanka_categories")
    .upsert(slCatRows, { onConflict: "slug" });
  if (slCatErr) {
    throw new Error(`Sri Lanka categories upsert error: ${slCatErr.message}`);
  }
  console.log(`✓ Sri Lanka categories seeded (${slCatRows.length})`);

  // 12. Sri Lanka Ranked Places by Category (upsert by category_slug + place_name)
  const slCatPlaceRows = SEED_SRI_LANKA_CATEGORY_PLACES.map(
    ({ id: _id, ...rest }) => rest
  );
  const { error: slCatPlaceErr } = await supabase
    .from("sri_lanka_category_places")
    .upsert(slCatPlaceRows, { onConflict: "category_slug,place_name" });
  if (slCatPlaceErr) {
    throw new Error(
      `Sri Lanka category places upsert error: ${slCatPlaceErr.message}`
    );
  }
  console.log(`✓ Sri Lanka category-place entries seeded (${slCatPlaceRows.length})`);

  console.log("Seed completed successfully!");
}

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
