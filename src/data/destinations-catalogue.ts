import type {
  ContinentName,
  InternationalDestinationRecord,
  SriLankaCategoryPlaceRecord,
  SriLankaCategoryRecord,
  SriLankaDestinationRecord,
  SriLankaProvince,
} from "@/types/domain";

export const CONTINENTS: readonly ContinentName[] = [
  "Asia",
  "Africa",
  "Europe",
  "North America & Caribbean",
  "South America",
  "Australia & Oceania",
] as const;

export const SRI_LANKA_PROVINCES: readonly SriLankaProvince[] = [
  "Western Province",
  "Central Province",
  "Southern Province",
  "Northern Province",
  "Eastern Province",
  "North Central Province",
  "North Western Province",
  "Uva Province",
  "Sabaragamuwa Province",
] as const;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// =============================================================================
// 1. INTERNATIONAL TOUR DESTINATIONS (6 Continents — 59 Client PDF + Japan & Dubai)
// =============================================================================
const RAW_INTERNATIONAL_BY_CONTINENT: ReadonlyArray<{
  continent: ContinentName;
  countries: readonly string[];
}> = [
  {
    continent: "Asia",
    countries: [
      "Singapore",
      "India",
      "Thailand",
      "Maldives",
      "Malaysia",
      "Japan",
      "Dubai (UAE)",
      "Vietnam",
      "Indonesia",
      "Nepal",
      "Cambodia",
      "Laos",
      "Azerbaijan",
      "Uzbekistan",
      "Timor-Leste",
    ],
  },
  {
    continent: "Africa",
    countries: [
      "Mauritius",
      "Seychelles",
      "Kenya",
      "Tanzania",
      "Rwanda",
      "Madagascar",
      "Malawi",
      "Comoros",
    ],
  },
  {
    continent: "Europe",
    countries: [
      "France",
      "Italy",
      "Switzerland",
      "Germany",
      "United Kingdom",
      "Netherlands",
      "Belgium",
      "Spain",
      "Portugal",
      "Greece",
      "Austria",
      "Finland",
      "Sweden",
      "Norway",
      "Denmark",
      "Czech Republic",
    ],
  },
  {
    continent: "North America & Caribbean",
    countries: [
      "Mexico",
      "Bahamas",
      "Barbados",
      "Jamaica",
      "Dominican Republic",
      "Grenada",
      "Dominica",
      "Saint Vincent and the Grenadines",
      "Haiti",
    ],
  },
  {
    continent: "South America",
    countries: ["Brazil", "Argentina", "Peru", "Chile", "Colombia", "Venezuela"],
  },
  {
    continent: "Australia & Oceania",
    countries: [
      "Australia",
      "New Zealand",
      "Fiji",
      "Samoa",
      "Vanuatu",
      "Palau",
      "Micronesia",
    ],
  },
];

export const SEED_INTERNATIONAL_DESTINATIONS: InternationalDestinationRecord[] =
  (() => {
    const rows: InternationalDestinationRecord[] = [];
    let id = 1;
    for (const group of RAW_INTERNATIONAL_BY_CONTINENT) {
      group.countries.forEach((countryName, idx) => {
        rows.push({
          id: id++,
          slug: slugify(countryName),
          country_name: countryName,
          continent: group.continent,
          sort_order: idx + 1,
          is_published: true,
        });
      });
    }
    return rows;
  })();

// =============================================================================
// 2. SRI LANKA DESTINATIONS (All 9 Provinces — 95 Unique Places)
// =============================================================================
const RAW_SRI_LANKA_PROVINCE_PLACES: ReadonlyArray<{
  province: SriLankaProvince;
  places: ReadonlyArray<{
    name: string;
    highlight: string;
    secondary_province?: SriLankaProvince;
  }>;
}> = [
  {
    province: "Western Province",
    places: [
      { name: "Colombo", highlight: "Street food, city hotels, colonial heritage & Galle Face" },
      { name: "Negombo", highlight: "Airport coastal gateway, lagoon sunsets & fresh seafood" },
      { name: "Mount Lavinia", highlight: "Historic seaside suburb & golden beach near Colombo" },
      { name: "Kalutara", highlight: "Kalutara Bodhiya & relaxed West Coast resorts" },
      { name: "Beruwala", highlight: "Ayurveda sanctuaries, calm beaches & Kechimalai Mosque" },
      { name: "Wadduwa", highlight: "Palm-lined coastal resorts & wellness escapes" },
      { name: "Panadura", highlight: "Easy coastal day trip south of Colombo" },
      { name: "Moratuwa", highlight: "Traditional Sri Lankan wood carving & furniture crafts" },
    ],
  },
  {
    province: "Central Province",
    places: [
      { name: "Kandy", highlight: "Temple of the Sacred Tooth Relic, royal lake & gardens" },
      { name: "Nuwara Eliya", highlight: "Cool-climate Ceylon tea estates, bungalows & Gregory Lake" },
      { name: "Dambulla", highlight: "UNESCO Golden Cave Temple paintings & sacred shrines" },
      { name: "Matale", highlight: "Fragrant spice gardens & Muthumariamman Kovil" },
      { name: "Sigiriya", highlight: "5th-century UNESCO Lion Rock fortress & jungle retreats" },
      { name: "Knuckles Mountain Range", highlight: "Cloud-forest trekking, camping & Meemure village stays" },
      { name: "Horton Plains", highlight: "World's End escarpment trek, highland mist & sambar deer" },
      { name: "Riverston", highlight: "Windy mountain viewpoints & Pitawala Pathana trails" },
      { name: "Pidurangala", highlight: "Iconic sunrise hike facing Sigiriya Lion Rock" },
      { name: "Ambuluwawa", highlight: "Panoramic spiral tower above mountain valleys" },
    ],
  },
  {
    province: "Southern Province",
    places: [
      { name: "Galle", highlight: "UNESCO Dutch Fort ramparts, boutique hotels & cafés" },
      { name: "Mirissa", highlight: "Blue whale watching, sunset beaches & surf cafés" },
      { name: "Unawatuna", highlight: "Easy calm swimming bay, diving & snorkelling near Galle" },
      { name: "Hikkaduwa", highlight: "Coral reefs, sea turtles, surfing & coastal energy" },
      { name: "Bentota", highlight: "Luxury beach resorts, Ayurveda & river water sports" },
      { name: "Tangalle", highlight: "Quiet palm-fringed coves & private beachfront villas" },
      { name: "Weligama", highlight: "Gentle beginner surf bay & oceanfront resorts" },
      { name: "Matara", highlight: "Star Fort, Polhena turtles, Paravi Duwa & Dondra temple" },
      { name: "Hiriketiya", highlight: "Horseshoe surf cove, yoga stays & laid-back cafés" },
      {
        name: "Yala National Park",
        highlight: "Premier leopard, wild elephant & sloth bear jeep safaris",
        secondary_province: "Uva Province",
      },
      { name: "Bundala National Park", highlight: "Coastal wetland sanctuary with flamingos & water birds" },
      { name: "Koggala", highlight: "Tranquil coastal beach, scenic lake & low-country tea estate" },
    ],
  },
  {
    province: "Northern Province",
    places: [
      { name: "Jaffna", highlight: "Northern Tamil heritage, Dutch Fort, crab curry & island cycling" },
      { name: "Point Pedro", highlight: "Sri Lanka's northernmost tip, kovils & famous vadai" },
      { name: "Delft Island", highlight: "Remote coral-wall island life & roaming wild ponies" },
      { name: "Nallur", highlight: "Historic Nallur Kandaswamy Kovil & cultural centre" },
      { name: "Casuarina Beach", highlight: "Calm shallow turquoise water on Karainagar Island" },
      { name: "Keerimalai", highlight: "Naguleswaram Kovil & sacred coastal mineral springs" },
      { name: "Nagadeepa Island", highlight: "Sacred Buddhist temple & Nagapooshani Amman Kovil" },
      { name: "Mannar Island", highlight: "Flamingos, ancient baobab trees, fort & Madhu Church" },
      { name: "Kayts", highlight: "Quiet northern causeways & scenic island cycling roads" },
      { name: "Chundikulam National Park", highlight: "Uncrowded bird sanctuary for migrant water birds" },
    ],
  },
  {
    province: "Eastern Province",
    places: [
      { name: "Trincomalee", highlight: "Koneswaram Cliff Temple, Fort Frederick & East Coast bays" },
      { name: "Nilaveli", highlight: "White-sand East Coast beach & Pigeon Island snorkelling" },
      { name: "Uppuveli", highlight: "Relaxed beachfront cafés, diving & calm May–Sep seas" },
      { name: "Pasikuda", highlight: "Shallow, ultra-calm family-friendly turquoise bay" },
      { name: "Batticaloa", highlight: "Lagoon fishing life, historic fort, shipwreck diving & seafood" },
      { name: "Arugam Bay", highlight: "World-renowned East Coast surf breaks & yoga retreats" },
      { name: "Pottuvil", highlight: "Mangrove lagoon safaris & surf-point gateway" },
      { name: "Kalkudah", highlight: "Long, peaceful, uncrowded golden coastline" },
      { name: "Kumana National Park", highlight: "Quiet East Coast wildlife park for nesting birds & leopards" },
      { name: "Marble Beach", highlight: "Crystal-clear calm bay near Trincomalee" },
    ],
  },
  {
    province: "North Central Province",
    places: [
      { name: "Anuradhapura", highlight: "Sacred ancient capital, Jaya Sri Maha Bodhi & Ruwanwelisaya" },
      { name: "Polonnaruwa", highlight: "Medieval royal city ruins, Gal Vihara & flat heritage cycling" },
      { name: "Mihintale", highlight: "Hilltop birthplace of Sri Lankan Buddhism & stone stairways" },
      { name: "Ritigala", highlight: "Mysterious shaded forest monastery ruins" },
      { name: "Minneriya National Park", highlight: "World-famous wild elephant gathering (July to October)" },
      { name: "Kaudulla National Park", highlight: "Wild elephant herds around serene dry-zone reservoirs" },
      { name: "Habarana", highlight: "Central base for elephant safaris, eco-lodges & village tours" },
      { name: "Medirigiriya", highlight: "Atmospheric ancient circular vatadage temple" },
      { name: "Aukana", highlight: "Monumental 5th-century standing Buddha statue" },
      { name: "Kala Wewa", highlight: "Vast ancient reservoir with wild elephants & sunset views" },
    ],
  },
  {
    province: "North Western Province",
    places: [
      { name: "Kalpitiya", highlight: "Dolphin watching, kitesurfing, fishing villages & Talawila Church" },
      { name: "Wilpattu National Park", highlight: "Sri Lanka's largest park — leopards, lakes & fewer jeeps" },
      { name: "Puttalam", highlight: "Coastal lagoon town on the gateway route to Wilpattu" },
      { name: "Chilaw", highlight: "Fresh coastal crabs, seafood & nearby heritage temples" },
      { name: "Marawila", highlight: "Quiet beachfront resorts & Ayurveda stays north of Negombo" },
      { name: "Yapahuwa", highlight: "Dramatic 13th-century rock fortress & ornamental stone steps" },
      { name: "Munneswaram Temple", highlight: "Revered historic Hindu temple complex near Chilaw" },
      { name: "Alankuda", highlight: "Tranquil beachfront eco-stays & marine excursions in Kalpitiya" },
      { name: "Panduwasnuwara", highlight: "Serene 12th-century royal palace & monastery ruins" },
      { name: "Anawilundawa Wetland Sanctuary", highlight: "Ramsar mangrove & tank sanctuary for birdwatching" },
    ],
  },
  {
    province: "Uva Province",
    places: [
      { name: "Ella", highlight: "Nine Arch Bridge, Little Adam's Peak, hill cafés & tea trails" },
      { name: "Badulla", highlight: "Hill-country rail terminus, Uva tea & Muthiyangana temple" },
      { name: "Haputale", highlight: "Dramatic cloud-ridge viewpoints & historic Dambatenne estate" },
      { name: "Bandarawela", highlight: "Cool-climate highland town for restful mountain stays" },
      { name: "Diyaluma Falls", highlight: "Sri Lanka's second-highest waterfall with natural infinity pools" },
      { name: "Dunhinda Falls", highlight: "Scenic forest walk to a dramatic misty waterfall" },
      { name: "Ravana Falls", highlight: "Accessible roadside waterfall outside Ella" },
      { name: "Lipton's Seat", highlight: "Panoramic sunrise viewpoint across emerald Uva tea hills" },
      { name: "Adisham Bungalow", highlight: "Historic stone monastery & gardens in Haputale" },
      { name: "Namunukula Mountain", highlight: "Rewarding highland ridge climb with sweeping views" },
      { name: "Madulsima", highlight: "Cliff-edge camping above rolling clouds & mountain peaks" },
      { name: "Bogoda Wooden Bridge", highlight: "Centuries-old covered wooden bridge & village cave temple" },
      { name: "Kataragama", highlight: "Sacred multi-faith pilgrimage town near Yala" },
    ],
  },
  {
    province: "Sabaragamuwa Province",
    places: [
      { name: "Ratnapura", highlight: "Sri Lanka's historic City of Gems, mines & gem museum" },
      { name: "Kitulgala", highlight: "Kelani River white-water rafting, canyoning & rainforest birds" },
      { name: "Adam's Peak (Sri Pada)", highlight: "Iconic sacred sunrise pilgrimage climb (December to May)" },
      { name: "Udawalawe National Park", highlight: "Year-round wild elephant sightings & Elephant Transit Home" },
      { name: "Sinharaja Forest Reserve", highlight: "UNESCO lowland rainforest with endemic Sri Lankan birds" },
      { name: "Belihuloya", highlight: "Riverside eco-lodges, paddy walks, camping & gentle hikes" },
      { name: "Bopath Ella Falls", highlight: "Leaf-shaped waterfall ideal for easy family day trips" },
      { name: "Bambarakanda Falls", highlight: "Sri Lanka's tallest waterfall & highland hiking trails" },
      { name: "Kuruwita", highlight: "Gateway valley to Adam's Peak trails & prehistoric caves" },
      { name: "Pinnawala Elephant Orphanage", highlight: "Optional stop near Kegalle — confirmed with guests first" },
      { name: "Batadomba Lena", highlight: "Forest walk to an ancient prehistoric rock cave" },
      { name: "Maduwanwela Walawwa", highlight: "Historic chieftain's ancestral manor house & courtyards" },
    ],
  },
];

export const SEED_SRI_LANKA_DESTINATIONS: SriLankaDestinationRecord[] = (() => {
  const rows: SriLankaDestinationRecord[] = [];
  let id = 1;
  for (const group of RAW_SRI_LANKA_PROVINCE_PLACES) {
    group.places.forEach((place, idx) => {
      rows.push({
        id: id++,
        slug: slugify(place.name),
        name: place.name,
        province: group.province,
        secondary_province: place.secondary_province ?? null,
        highlight: place.highlight,
        sort_order: idx + 1,
        is_published: true,
      });
    });
  }
  return rows;
})();

// =============================================================================
// 3. SRI LANKA 18 OFFICIAL CATEGORIES & RANKED PLACES BY CATEGORY (PDF 3)
// =============================================================================
export const SEED_SRI_LANKA_CATEGORIES: SriLankaCategoryRecord[] = [
  {
    id: 1,
    slug: "wildlife-tourism",
    name: "Wildlife Tourism",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 1,
    is_published: true,
  },
  {
    id: 2,
    slug: "adventure-tourism",
    name: "Adventure Tourism",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 2,
    is_published: true,
  },
  {
    id: 3,
    slug: "beach-holidays",
    name: "Beach Holidays",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note:
      "Sri Lanka's dual monsoon pattern means sunny beaches year-round: South & West coasts shine December to April, while the East Coast shines May to September.",
    sort_order: 3,
    is_published: true,
  },
  {
    id: 4,
    slug: "honeymoon-packages",
    name: "Honeymoon Packages",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 4,
    is_published: true,
  },
  {
    id: 5,
    slug: "luxury-holidays",
    name: "Luxury Holidays",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 5,
    is_published: true,
  },
  {
    id: 6,
    slug: "village-tourism",
    name: "Village Tourism",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 6,
    is_published: true,
  },
  {
    id: 7,
    slug: "food-and-culinary-experiences",
    name: "Food & Culinary Experiences",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 7,
    is_published: true,
  },
  {
    id: 8,
    slug: "tea-plantation-experiences",
    name: "Tea Plantation Experiences",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 8,
    is_published: true,
  },
  {
    id: 9,
    slug: "wellness-and-ayurveda-tourism",
    name: "Wellness & Ayurveda Tourism",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 9,
    is_published: true,
  },
  {
    id: 10,
    slug: "nature-and-wildlife-photography",
    name: "Nature & Wildlife Photography",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 10,
    is_published: true,
  },
  {
    id: 11,
    slug: "family-holidays",
    name: "Family Holidays",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 11,
    is_published: true,
  },
  {
    id: 12,
    slug: "scenic-train-journeys",
    name: "Scenic Train Journeys",
    place_column_label: "Route",
    detail_column_label: "What for",
    advisory_note:
      "Rail service update: Following the 2025 cyclone, trains between Kandy and Nanu Oya are temporarily suspended. Our itineraries include a scenic private car transfer from Kandy to Nanu Oya, then join the famous hill-country train from Nanu Oya to Ella.",
    sort_order: 12,
    is_published: true,
  },
  {
    id: 13,
    slug: "water-sports-and-marine-adventures",
    name: "Water Sports & Marine Adventures",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 13,
    is_published: true,
  },
  {
    id: 14,
    slug: "religious-and-spiritual-tourism",
    name: "Religious & Spiritual Tourism",
    place_column_label: "Place",
    detail_column_label: "What to visit",
    advisory_note: "",
    sort_order: 14,
    is_published: true,
  },
  {
    id: 15,
    slug: "cycling-and-hiking-tours",
    name: "Cycling & Hiking Tours",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 15,
    is_published: true,
  },
  {
    id: 16,
    slug: "birdwatching-tours",
    name: "Birdwatching Tours",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 16,
    is_published: true,
  },
  {
    id: 17,
    slug: "eco-tourism-and-sustainable-travel",
    name: "Eco Tourism & Sustainable Travel",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 17,
    is_published: true,
  },
  {
    id: 18,
    slug: "historical",
    name: "Historical",
    place_column_label: "Place",
    detail_column_label: "What for",
    advisory_note: "",
    sort_order: 18,
    is_published: true,
  },
];

interface RawCategoryPlaceInput {
  place_name: string;
  highlights: string;
  best_months?: string;
  is_available?: boolean;
  staff_note?: string;
}

const RAW_CATEGORY_PLACES: Record<string, readonly RawCategoryPlaceInput[]> = {
  "wildlife-tourism": [
    { place_name: "Yala National Park", highlights: "Leopards, elephants, bears" },
    { place_name: "Udawalawe National Park", highlights: "Elephants all year" },
    { place_name: "Wilpattu National Park", highlights: "Leopards, fewer jeeps" },
    { place_name: "Minneriya National Park", highlights: "Big elephant gathering, July to October" },
    { place_name: "Kaudulla National Park", highlights: "Elephants, near Minneriya" },
    { place_name: "Habarana", highlights: "Base for elephant safaris, Hurulu Eco Park" },
    { place_name: "Mirissa", highlights: "Whales and dolphins, December to April" },
    { place_name: "Kalpitiya", highlights: "Dolphins, November to April" },
    { place_name: "Kumana National Park", highlights: "Birds, leopards, quiet" },
    { place_name: "Bundala National Park", highlights: "Flamingos, crocodiles" },
    { place_name: "Chundikulam National Park", highlights: "Water birds, very quiet" },
    { place_name: "Puttalam", highlights: "Stop on the way to Wilpattu" },
  ],
  "adventure-tourism": [
    { place_name: "Kitulgala", highlights: "White water rafting, canyoning" },
    { place_name: "Ella", highlights: "Zip line, Ella Rock, Little Adam's Peak" },
    { place_name: "Knuckles Mountain Range", highlights: "Trekking and camping" },
    { place_name: "Diyaluma Falls", highlights: "Natural pools on top of the waterfall" },
    { place_name: "Riverston", highlights: "Windy viewpoints, Pitawala Pathana" },
    { place_name: "Madulsima", highlights: "Camping at the cliff edge" },
    { place_name: "Belihuloya", highlights: "Camping, river bathing, hikes" },
    { place_name: "Ambuluwawa", highlights: "Climbing the spiral tower" },
    { place_name: "Batadomba Lena", highlights: "Forest walk to an ancient cave" },
  ],
  "beach-holidays": [
    { place_name: "Unawatuna", highlights: "Easy swimming, close to Galle", best_months: "December to April" },
    { place_name: "Mirissa", highlights: "Whales, cafes, sunsets", best_months: "December to April" },
    { place_name: "Pasikuda", highlights: "Shallow, calm water for families", best_months: "May to September" },
    { place_name: "Nilaveli", highlights: "White sand, Pigeon Island", best_months: "May to September" },
    { place_name: "Arugam Bay", highlights: "Surfing", best_months: "May to September" },
    { place_name: "Hiriketiya", highlights: "Small bay, surfing, cafes", best_months: "December to April" },
    { place_name: "Bentota", highlights: "Resorts, water sports", best_months: "December to April" },
    { place_name: "Tangalle", highlights: "Quiet, long beaches", best_months: "December to April" },
    { place_name: "Weligama", highlights: "Learning to surf", best_months: "December to April" },
    { place_name: "Hikkaduwa", highlights: "Coral, turtles, nightlife", best_months: "December to April" },
    { place_name: "Uppuveli", highlights: "Relaxed, close to Trincomalee", best_months: "May to September" },
    { place_name: "Marble Beach", highlights: "Clear, calm water", best_months: "May to September" },
    { place_name: "Kalkudah", highlights: "Long and empty", best_months: "May to September" },
    { place_name: "Koggala", highlights: "Quiet beach and lake", best_months: "December to April" },
    { place_name: "Beruwala", highlights: "Resorts, calm stay", best_months: "December to April" },
    { place_name: "Kalutara and Wadduwa", highlights: "Resorts close to Colombo", best_months: "December to April" },
    { place_name: "Negombo", highlights: "Close to the airport", best_months: "December to April" },
    { place_name: "Mount Lavinia and Panadura", highlights: "Day trip from Colombo", best_months: "December to April" },
    { place_name: "Marawila", highlights: "Quiet hotels, close to Negombo", best_months: "December to April" },
    { place_name: "Alankuda", highlights: "Simple beach stay in Kalpitiya", best_months: "December to April" },
    { place_name: "Casuarina Beach", highlights: "Shallow water near Jaffna", best_months: "Check with a local hotel" },
  ],
  "honeymoon-packages": [
    { place_name: "Ella", highlights: "Mountain views, cosy stays" },
    { place_name: "Nuwara Eliya", highlights: "Cool weather, tea hills" },
    { place_name: "Bentota", highlights: "Beach resorts, river boat rides" },
    { place_name: "Tangalle", highlights: "Private villas, quiet beaches" },
    { place_name: "Galle", highlights: "Fort walks, boutique hotels" },
    { place_name: "Mirissa", highlights: "Sunsets and beach dinners" },
    { place_name: "Sigiriya", highlights: "Hot air balloon (optional extra), pool villas" },
    { place_name: "Kandy", highlights: "Hill hotels, culture" },
    { place_name: "Pasikuda and Nilaveli", highlights: "Beach escapes", best_months: "May to September" },
  ],
  "luxury-holidays": [
    { place_name: "Galle", highlights: "Boutique hotels and villas" },
    { place_name: "Tangalle", highlights: "Beach resorts and private villas" },
    { place_name: "Weligama and Koggala", highlights: "Oceanfront resorts" },
    { place_name: "Bentota", highlights: "Resorts and villas" },
    { place_name: "Yala National Park", highlights: "Luxury tents and private safaris" },
    { place_name: "Hatton and Nuwara Eliya", highlights: "Tea estate bungalows" },
    { place_name: "Sigiriya", highlights: "Nature resorts with rock views" },
    { place_name: "Kandy", highlights: "Hill resorts" },
    { place_name: "Colombo", highlights: "City hotels, dining, shopping" },
    { place_name: "Trincomalee", highlights: "Beachfront resorts", best_months: "May to September" },
  ],
  "village-tourism": [
    { place_name: "Habarana and Sigiriya", highlights: "Hiriwadunna village: bullock cart, boat ride, village lunch" },
    { place_name: "Knuckles Mountain Range", highlights: "Meemure village stay" },
    { place_name: "Belihuloya", highlights: "Paddy fields and homestays" },
    { place_name: "Delft Island", highlights: "Island life, wild ponies" },
    { place_name: "Batticaloa", highlights: "Lagoon and fishing life" },
    { place_name: "Kalpitiya", highlights: "Fishing villages" },
    { place_name: "Bogoda Wooden Bridge", highlights: "Old bridge and temple in a village" },
    { place_name: "Moratuwa", highlights: "Wood carving and furniture making" },
  ],
  "food-and-culinary-experiences": [
    { place_name: "Colombo", highlights: "Street food, Pettah market, crab" },
    { place_name: "Jaffna", highlights: "Crab curry, dosa, odiyal kool" },
    { place_name: "Matale", highlights: "Spice gardens" },
    { place_name: "Negombo", highlights: "Fish market, fresh seafood" },
    { place_name: "Kandy", highlights: "Home cooking classes" },
    { place_name: "Galle", highlights: "Fort cafes, cooking classes" },
    { place_name: "Point Pedro", highlights: "Point Pedro vadai" },
    { place_name: "Chilaw", highlights: "Crabs and seafood" },
    { place_name: "Batticaloa", highlights: "Lagoon crab and prawns, Muslim and Tamil food" },
  ],
  "tea-plantation-experiences": [
    { place_name: "Nuwara Eliya", highlights: "Tea factories and tea picking" },
    { place_name: "Lipton's Seat", highlights: "Sunrise over tea hills" },
    { place_name: "Haputale", highlights: "Dambatenne tea factory" },
    { place_name: "Hatton", highlights: "Tea bungalows, estate walks" },
    { place_name: "Ella", highlights: "Small tea factories, easy walks" },
    { place_name: "Bandarawela and Badulla", highlights: "Uva tea" },
    { place_name: "Kandy", highlights: "Ceylon Tea Museum" },
    { place_name: "Koggala", highlights: "Low-country tea at Handunugoda" },
  ],
  "wellness-and-ayurveda-tourism": [
    { place_name: "Bentota and Beruwala", highlights: "Main area for Ayurveda resorts" },
    { place_name: "Wadduwa and Kalutara", highlights: "Ayurveda close to Colombo" },
    { place_name: "Sigiriya and Habarana", highlights: "Ayurveda and forest calm" },
    { place_name: "Marawila and Negombo", highlights: "Ayurveda near the airport" },
    { place_name: "Weligama and Hiriketiya", highlights: "Yoga and surf stays" },
    { place_name: "Bandarawela", highlights: "Cool weather rest" },
    { place_name: "Arugam Bay", highlights: "Yoga retreats", best_months: "May to September" },
    { place_name: "Trincomalee", highlights: "Kanniya hot wells" },
  ],
  "nature-and-wildlife-photography": [
    { place_name: "Pidurangala", highlights: "Sunrise with Sigiriya rock" },
    { place_name: "Yala and Wilpattu National Parks", highlights: "Leopards" },
    { place_name: "Horton Plains", highlights: "World's End, mist, sambar deer" },
    { place_name: "Ella", highlights: "Nine Arch Bridge" },
    { place_name: "Lipton's Seat", highlights: "Tea hills at sunrise" },
    { place_name: "Riverston", highlights: "Mountains and mist" },
    { place_name: "Diyaluma Falls", highlights: "Pools and valley view" },
    { place_name: "Bambarakanda Falls", highlights: "Tallest waterfall in Sri Lanka" },
    { place_name: "Dunhinda Falls and Ravana Falls", highlights: "Easy waterfall photos" },
    { place_name: "Mannar Island", highlights: "Flamingos, baobab tree" },
    { place_name: "Kala Wewa", highlights: "Elephants and big lake" },
    { place_name: "Sinharaja Forest Reserve", highlights: "Rainforest, rare birds" },
    { place_name: "Ambuluwawa", highlights: "Tower and mountains" },
  ],
  "family-holidays": [
    { place_name: "Kandy", highlights: "Temple, lake, Peradeniya Gardens" },
    { place_name: "Nuwara Eliya", highlights: "Gregory Lake, parks, cool weather" },
    { place_name: "Udawalawe National Park", highlights: "Elephant safari, Elephant Transit Home" },
    { place_name: "Pasikuda", highlights: "Shallow sea for families", best_months: "May to September" },
    { place_name: "Unawatuna", highlights: "Easy swimming" },
    { place_name: "Bentota", highlights: "River boat ride, turtles" },
    { place_name: "Hikkaduwa", highlights: "Turtles and coral" },
    { place_name: "Sigiriya and Dambulla", highlights: "Rock, caves, village tour" },
    {
      place_name: "Pinnawala Elephant Orphanage",
      highlights: "Elephants up close (optional stop on request)",
      staff_note:
        "Staff tip: Some travellers prefer wild or ethical elephant viewing (e.g., Udawalawe Elephant Transit Home) over Pinnawala — always confirm guest preference before adding.",
    },
    { place_name: "Colombo", highlights: "Malls, museum, Galle Face" },
    { place_name: "Bopath Ella Falls", highlights: "Easy day trip" },
  ],
  "scenic-train-journeys": [
    {
      place_name: "Nuwara Eliya (Nanu Oya) to Ella",
      highlights: "The best hill views",
      staff_note:
        "Check Sri Lanka Railways schedule before confirming. Use private car transfer from Kandy to Nanu Oya while Kandy–Nanu Oya rail remains closed after the 2025 cyclone.",
    },
    { place_name: "Ella to Badulla", highlights: "Nine Arch Bridge, Demodara loop" },
    { place_name: "Haputale to Ella", highlights: "Short ride through tea hills, good for children" },
    { place_name: "Bandarawela to Ella", highlights: "Very short scenic hill ride" },
    { place_name: "Colombo to Galle and Matara", highlights: "Along the southern sea" },
    { place_name: "Colombo to Jaffna", highlights: "Long ride to the north" },
    { place_name: "Colombo to Trincomalee or Batticaloa", highlights: "Long ride to the east" },
    {
      place_name: "Kandy to Ella",
      highlights:
        "Classic full hill-country route — temporarily unavailable while the Kandy to Nanu Oya line is under restoration (we currently transfer by car to Nanu Oya and board the train to Ella)",
      is_available: false,
      staff_note:
        "Do NOT sell full Kandy–Ella train tickets until Sri Lanka Railways officially reopens the Kandy–Nanu Oya section following the 2025 cyclone. Flip is_available back to true once restored.",
    },
  ],
  "water-sports-and-marine-adventures": [
    { place_name: "Bentota", highlights: "Jet ski, banana boat, river sports" },
    { place_name: "Weligama", highlights: "Beginner surfing" },
    { place_name: "Hikkaduwa", highlights: "Surfing, snorkelling, diving" },
    { place_name: "Arugam Bay and Pottuvil", highlights: "Surfing, lagoon boat ride" },
    { place_name: "Kalpitiya and Alankuda", highlights: "Kitesurfing, dolphins, diving" },
    { place_name: "Mirissa", highlights: "Whale watching, snorkelling" },
    { place_name: "Nilaveli and Uppuveli", highlights: "Snorkelling at Pigeon Island, diving" },
    { place_name: "Trincomalee", highlights: "Diving, boat trips" },
    { place_name: "Hiriketiya", highlights: "Surfing" },
    { place_name: "Unawatuna", highlights: "Diving, snorkelling" },
    { place_name: "Batticaloa", highlights: "Shipwreck diving, kayaking" },
    { place_name: "Matara", highlights: "Turtles at Polhena" },
    { place_name: "Pasikuda and Kalkudah", highlights: "Easy water sports" },
    { place_name: "Negombo", highlights: "Lagoon boat rides, diving" },
  ],
  "religious-and-spiritual-tourism": [
    { place_name: "Kandy", highlights: "Temple of the Tooth" },
    { place_name: "Anuradhapura", highlights: "Sri Maha Bodhi, Ruwanweliseya" },
    { place_name: "Nallur, Jaffna", highlights: "Nallur Kandaswamy Kovil" },
    { place_name: "Adam's Peak (Sri Pada)", highlights: "Sacred to many faiths", best_months: "December to May" },
    { place_name: "Kataragama", highlights: "Temple shared by many faiths" },
    { place_name: "Nuwara Eliya", highlights: "Seetha Amman Kovil in Seetha Eliya, Ramboda Hanuman Kovil" },
    { place_name: "Nagadeepa Island", highlights: "Nagadeepa temple, Nagapooshani Amman Kovil" },
    { place_name: "Trincomalee", highlights: "Koneswaram Kovil" },
    { place_name: "Mihintale", highlights: "Where Buddhism began in Sri Lanka" },
    { place_name: "Dambulla", highlights: "Cave temple" },
    { place_name: "Polonnaruwa", highlights: "Gal Vihara" },
    { place_name: "Munneswaram Temple", highlights: "Hindu temple near Chilaw" },
    { place_name: "Mannar", highlights: "Madhu Church, Thirukketheeswaram Kovil" },
    { place_name: "Keerimalai", highlights: "Naguleswaram Kovil, holy springs" },
    { place_name: "Point Pedro", highlights: "Vallipuram Kovil, Selva Sannidhi Kovil" },
    { place_name: "Colombo", highlights: "Gangaramaya, Kelaniya temple, St. Anthony's in Kochchikade, Red Mosque" },
    { place_name: "Kalutara", highlights: "Kalutara Bodhiya" },
    { place_name: "Matale", highlights: "Muthumariamman Kovil" },
    { place_name: "Batticaloa", highlights: "Mamangam Kovil" },
    { place_name: "Kalpitiya", highlights: "St. Anne's Church, Talawila" },
    { place_name: "Negombo", highlights: "St. Mary's Church" },
    { place_name: "Beruwala", highlights: "Kechimalai Mosque" },
    { place_name: "Aukana", highlights: "Tall standing Buddha" },
    { place_name: "Badulla", highlights: "Muthiyangana temple" },
    { place_name: "Matara", highlights: "Dondra temple, Paravi Duwa" },
    { place_name: "Ella", highlights: "Ravana Cave, for Ramayana tours" },
    { place_name: "Adisham Bungalow", highlights: "Christian monastery in Haputale" },
    { place_name: "Ritigala", highlights: "Old forest monastery" },
    { place_name: "Medirigiriya", highlights: "Ancient round temple" },
  ],
  "cycling-and-hiking-tours": [
    { place_name: "Ella", highlights: "Little Adam's Peak, easy hike" },
    { place_name: "Pidurangala", highlights: "Short sunrise climb, medium" },
    { place_name: "Horton Plains", highlights: "World's End loop, medium hike" },
    { place_name: "Adam's Peak (Sri Pada)", highlights: "Night climb for sunrise, hard" },
    { place_name: "Polonnaruwa", highlights: "Flat cycling around the ruins" },
    { place_name: "Anuradhapura", highlights: "Flat cycling around the sacred city" },
    { place_name: "Knuckles Mountain Range", highlights: "Forest treks, hard" },
    { place_name: "Dunhinda Falls", highlights: "Easy walk to the waterfall" },
    { place_name: "Bambarakanda Falls", highlights: "Waterfall and hill trails, medium" },
    { place_name: "Namunukula Mountain", highlights: "Mountain climb, hard" },
    { place_name: "Jaffna and Kayts", highlights: "Cycling on islands and sea roads" },
    { place_name: "Sigiriya", highlights: "Cycling on village roads" },
    { place_name: "Galle", highlights: "Cycling past paddy fields and villages" },
  ],
  "birdwatching-tours": [
    { place_name: "Sinharaja Forest Reserve", highlights: "Birds found only in Sri Lanka" },
    { place_name: "Bundala National Park", highlights: "Water birds, flamingos" },
    { place_name: "Kumana National Park", highlights: "Nesting birds", best_months: "April to July" },
    { place_name: "Mannar Island", highlights: "Flamingos and migrant birds", best_months: "November to March" },
    { place_name: "Kitulgala", highlights: "Rainforest birds" },
    { place_name: "Anawilundawa Wetland Sanctuary", highlights: "Wetland birds" },
    { place_name: "Horton Plains and Nuwara Eliya", highlights: "Hill birds, Victoria Park" },
    { place_name: "Udawalawe National Park", highlights: "Eagles and other big birds" },
    { place_name: "Chundikulam National Park", highlights: "Migrant water birds" },
  ],
  "eco-tourism-and-sustainable-travel": [
    { place_name: "Sinharaja Forest Reserve", highlights: "Rainforest walk with a local guide" },
    { place_name: "Knuckles Mountain Range", highlights: "Village stays and treks" },
    { place_name: "Belihuloya", highlights: "Eco lodges by the river" },
    { place_name: "Kitulgala", highlights: "Rainforest eco lodges" },
    { place_name: "Anawilundawa Wetland Sanctuary", highlights: "Mangroves and wetlands" },
    { place_name: "Habarana and Sigiriya", highlights: "Eco lodges and farm stays" },
    { place_name: "Ella", highlights: "Small eco stays, farm visits" },
  ],
  historical: [
    { place_name: "Sigiriya", highlights: "Rock fortress and old paintings" },
    { place_name: "Polonnaruwa", highlights: "Ancient city" },
    { place_name: "Anuradhapura", highlights: "Ancient capital" },
    { place_name: "Galle", highlights: "Dutch fort" },
    { place_name: "Kandy", highlights: "Last royal capital" },
    { place_name: "Dambulla", highlights: "Old cave paintings" },
    { place_name: "Mihintale", highlights: "Ancient monastery and steps" },
    { place_name: "Yapahuwa", highlights: "Rock fortress and stone steps" },
    { place_name: "Jaffna", highlights: "Dutch fort, public library" },
    { place_name: "Trincomalee", highlights: "Fort Frederick" },
    { place_name: "Medirigiriya", highlights: "Ancient round temple" },
    { place_name: "Ritigala", highlights: "Forest monastery ruins" },
    { place_name: "Aukana", highlights: "Tall standing Buddha" },
    { place_name: "Panduwasnuwara", highlights: "Old palace ruins" },
    { place_name: "Matara", highlights: "Star Fort" },
    { place_name: "Batticaloa and Mannar", highlights: "Old forts" },
    { place_name: "Bogoda Wooden Bridge", highlights: "Very old covered bridge" },
    { place_name: "Maduwanwela Walawwa", highlights: "Old manor house" },
    { place_name: "Kuruwita and Batadomba Lena", highlights: "Ancient cave where early people lived" },
    { place_name: "Ratnapura", highlights: "Gem mines and gem museum" },
  ],
};

export const SEED_SRI_LANKA_CATEGORY_PLACES: SriLankaCategoryPlaceRecord[] =
  (() => {
    const rows: SriLankaCategoryPlaceRecord[] = [];
    let id = 1;
    for (const category of SEED_SRI_LANKA_CATEGORIES) {
      const entries = RAW_CATEGORY_PLACES[category.slug] ?? [];
      entries.forEach((entry, idx) => {
        rows.push({
          id: id++,
          category_slug: category.slug,
          place_name: entry.place_name,
          highlights: entry.highlights,
          best_months: entry.best_months ?? "",
          is_available: entry.is_available ?? true,
          staff_note: entry.staff_note ?? "",
          sort_order: idx + 1,
          is_published: true,
        });
      });
    }
    return rows;
  })();
