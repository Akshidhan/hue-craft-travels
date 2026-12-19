export const siteConfig = {
  brandName: "Hue Craft Travels & Tourism",
  shortName: "Hue Craft",
  tagline: "Discover More. Travel Better. Experience Differently.",
  description:
    "Sri Lanka's complete travel and tourism platform — connecting Sri Lankan travellers with the world and welcoming international visitors to experience the authentic beauty of Sri Lanka.",
  locale: "en" as const,
  supportedLocales: ["en"] as const,
  plannedLocales: ["en", "si", "ta"] as const,
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@huecrafttravels.com",
    phoneDisplay: "+94 11 234 5678",
    whatsappDisplay: "+94 77 000 0000",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94770000000",
    address: "No. 42, Galle Road, Colombo 03, Sri Lanka",
    hours: "Mon – Sat: 8:30 AM – 6:30 PM (IST) · 24/7 WhatsApp Travel Desk",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
  legal: {
    visaDisclaimer:
      "Hue Craft Travels & Tourism provides professional visa guidance, application preparation, and document checking strictly within legally permitted and authorised scopes. We do not guarantee visa approval. All final visa decisions, processing times, and fee schedules rest solely with the relevant embassy, consulate, or immigration authority.",
    vehicleAvailabilityNote:
      "Vehicle availability is confirmed directly with our vetted Sri Lankan partner fleet providers prior to final booking confirmation.",
  },
} as const;

export type Locale = "en";

export const enDictionary = {
  nav: {
    home: "Home",
    about: "About Us",
    visaServices: "Visa Services",
    flightBooking: "Flight Booking",
    internationalTours: "International Tours",
    sriLankaTours: "Sri Lanka Tours",
    domesticTours: "Domestic Tours",
    vehicleRental: "Vehicle Rental",
    hotels: "Hotels & Accommodation",
    experiences: "Travel Experiences",
    customiseTrip: "Customise Your Trip",
    contact: "Contact Us",
    planMyTrip: "Plan My Trip",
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
