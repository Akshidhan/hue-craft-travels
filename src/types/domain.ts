export type CurrencyCode = "USD" | "LKR";

export type TourType = "international" | "inbound" | "domestic";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  overnight?: string;
}

export interface TourPackage {
  id: number;
  slug: string;
  title: string;
  tour_type: TourType;
  destination: string;
  categories: string[];
  duration_days: number;
  duration_nights: number;
  starting_price: number;
  currency: CurrencyCode;
  travel_dates_info: string;
  accommodation_summary: string;
  transport_info: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  terms_conditions: string;
  images: string[];
  is_featured: boolean;
  is_published: boolean;
}

export type VisaRegion = "Asia" | "Middle East" | "Europe" | "Other";

export interface VisaProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VisaCountry {
  id: number;
  slug: string;
  country_name: string;
  region: VisaRegion;
  flag_code: string;
  overview: string;
  official_website_url: string;
  supported_categories: string[];
  application_process: VisaProcessStep[];
  document_checklist: string[];
  government_fees_info: string;
  appointment_info: string;
  processing_time_info: string;
  faqs: FaqItem[];
  bg_image_url: string;
  subject_image_url: string;
  is_published: boolean;
}

export interface FeaturedDestination {
  id: number;
  slug: string;
  name: string;
  region: string;
  highlight: string;
  href: string;
  bg_image_url: string;
  subject_image_url: string;
  is_large: boolean;
  sort_order: number;
  is_published: boolean;
}

export type VehicleCategory =
  | "car"
  | "suv"
  | "van"
  | "kdh"
  | "minibus"
  | "luxury"
  | "airport_transfer";

export interface Vehicle {
  id: number;
  slug: string;
  name: string;
  category: VehicleCategory;
  seating_capacity: number;
  luggage_capacity: number;
  facilities: string[];
  driver_options: string[];
  rental_conditions: string;
  daily_rate_usd?: number;
  daily_rate_lkr: number;
  images: string[];
  supplier_id?: number | null;
  supplier_confirmed_available: boolean;
  is_published: boolean;
}

export interface Experience {
  id: number;
  slug: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  summary: string;
  description: string;
  highlights: string[];
  image_url: string;
  is_featured: boolean;
  is_published: boolean;
}

export interface Testimonial {
  id: number;
  customer_name: string;
  origin_country: string;
  trip_type: string;
  rating: number;
  quote: string;
  is_approved: boolean;
  created_at?: string;
}

export interface SiteFaq {
  id: number;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

export type EnquiryType =
  | "general"
  | "visa"
  | "flight"
  | "tour_international"
  | "tour_inbound"
  | "tour_domestic"
  | "vehicle"
  | "hotel"
  | "experience"
  | "custom_trip";

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "confirmed"
  | "completed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "deposit_paid" | "paid" | "refunded";

export interface CustomerRecord {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  nationality: string | null;
  preferred_currency: CurrencyCode;
  notes: string | null;
  created_at: string;
}

export interface EnquiryRecord {
  id: number;
  booking_ref: string;
  customer_id: number;
  enquiry_type: EnquiryType;
  status: EnquiryStatus;
  payment_status: PaymentStatus;
  source_page: string | null;
  details: Record<string, unknown>;
  assigned_to: string | null;
  created_at: string;
  customers?: CustomerRecord | null;
}

export interface QuotationRecord {
  id: number;
  enquiry_id: number;
  quote_number: string;
  amount: number;
  currency: CurrencyCode;
  summary: string | null;
  line_items: Array<{ description: string; amount: number }>;
  valid_until: string | null;
  status: "draft" | "sent" | "accepted" | "revised" | "declined";
  created_at: string;
}

export interface CommunicationLogRecord {
  id: number;
  enquiry_id: number;
  staff_id: string | null;
  channel: "email" | "whatsapp" | "phone" | "internal_note";
  summary: string;
  created_at: string;
}

export interface PaymentRecord {
  id: number;
  enquiry_id: number;
  amount: number;
  currency: CurrencyCode;
  method: "bank_transfer" | "card" | "cash" | "gateway";
  status: "pending" | "confirmed" | "refunded";
  reference_no: string | null;
  paid_at: string | null;
  created_at: string;
}

export interface SupplierRecord {
  id: number;
  name: string;
  category: "vehicle" | "hotel" | "tour_operator" | "airline" | "experience";
  contact_person: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
}

export type UserRole =
  | "admin"
  | "staff"
  | "ticketing"
  | "visa_agent"
  | "customer";

export interface AdminUserRecord {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  email_verified: boolean;
  email_confirmed_at: string | null;
  last_sign_in_at: string | null;
  is_suspended: boolean;
  banned_until: string | null;
  created_at: string;
  is_current_user: boolean;
}

export type ContinentName =
  | "Asia"
  | "Africa"
  | "Europe"
  | "North America & Caribbean"
  | "South America"
  | "Australia & Oceania";

export type SriLankaProvince =
  | "Western Province"
  | "Central Province"
  | "Southern Province"
  | "Northern Province"
  | "Eastern Province"
  | "North Central Province"
  | "North Western Province"
  | "Uva Province"
  | "Sabaragamuwa Province";

export interface InternationalDestinationRecord {
  id: number;
  slug: string;
  country_name: string;
  continent: ContinentName;
  sort_order: number;
  is_published: boolean;
}

export interface SriLankaDestinationRecord {
  id: number;
  slug: string;
  name: string;
  province: SriLankaProvince;
  secondary_province?: SriLankaProvince | null;
  highlight: string;
  sort_order: number;
  is_published: boolean;
}

export interface SriLankaCategoryRecord {
  id: number;
  slug: string;
  name: string;
  place_column_label: string;
  detail_column_label: string;
  advisory_note: string;
  sort_order: number;
  is_published: boolean;
}

export interface SriLankaCategoryPlaceRecord {
  id: number;
  category_slug: string;
  place_name: string;
  highlights: string;
  best_months: string;
  is_available: boolean;
  staff_note?: string;
  sort_order: number;
  is_published: boolean;
}
