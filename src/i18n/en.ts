export const siteConfig = {
  brandName: "elsewhere Travels & Tours",
  shortName: "elsewhere",
  tagline: "There's more out there.",
  description:
    "Private tours across Sri Lanka, holidays around the world, 22-country visa guidance, flights, curated stays, and chauffeur vehicles — all planned by one team in Colombo.",
  locale: "en" as const,
  supportedLocales: ["en"] as const,
  plannedLocales: ["en", "si", "ta"] as const,
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "elsewheretravelstours@gmail.com",
    phoneDisplay: "+94 75 018 9329",
    whatsappDisplay: "+94 75 018 9329",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94750189329",
    address: "No. 11, Charlemont Road, Colombo 06, Sri Lanka",
    hours: "Mon – Sat: 8:30 AM – 6:30 PM (Sri Lanka time) · 24/7 WhatsApp Travel Desk",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
  legal: {
    visaDisclaimer:
      "elsewhere Travels & Tours provides professional visa guidance, application preparation, and document checking strictly within legally permitted and authorised scopes. We do not guarantee visa approval. All final visa decisions, processing times, and fee schedules rest solely with the relevant embassy, consulate, or immigration authority.",
    vehicleAvailabilityNote:
      "Vehicle availability is confirmed directly with our vetted Sri Lankan partner fleet providers prior to final booking confirmation.",
  },
} as const;

export type Locale = "en";

export const enDictionary = {
  nav: {
    home: "Home",
    about: "About us",
    visaServices: "Visa help",
    flightBooking: "Flights",
    internationalTours: "Trips abroad",
    sriLankaTours: "Sri Lanka tours",
    domesticTours: "Local tours",
    vehicleRental: "Cars and vans",
    hotels: "Hotels & stays",
    experiences: "Experiences",
    customiseTrip: "Plan my trip",
    contact: "Contact",
    planMyTrip: "Plan my trip",
    whatsapp: "WhatsApp",
  },
  groups: {
    tours: "Tours & Holidays",
    services: "Travel Services",
  },
} as const;

export function t() {
  return enDictionary;
}
