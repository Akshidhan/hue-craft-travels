import type { VisaCountry } from "@/types/domain";

export const VISA_SERVICE_CATEGORIES = [
  {
    id: "tourist",
    title: "Tourist Visa Assistance",
    description:
      "Itinerary alignment, hotel & flight reservation support, financial documentation review, and form preparation for leisure travel.",
  },
  {
    id: "business",
    title: "Business Visa Assistance",
    description:
      "Support for conferences, corporate meetings, trade delegations, and invitation-letter verification.",
  },
  {
    id: "student",
    title: "Student Visa Application Support",
    description:
      "Document checklist audits, financial sponsor file review, and embassy submission guidance for international studies.",
  },
  {
    id: "family",
    title: "Family Visit Visa Assistance",
    description:
      "Relationship proof verification, host sponsorship letter guidance, and complete file compilation.",
  },
  {
    id: "transit",
    title: "Transit Visa Information",
    description:
      "Layover entry requirements, airside vs. landside transit rules, and short-stay transit documentation.",
  },
  {
    id: "document-checking",
    title: "Visa Document Checking",
    description:
      "Thorough pre-submission audit of bank statements, employment letters, travel insurance, and application forms.",
  },
  {
    id: "guidance",
    title: "Application Guidance",
    description:
      "Step-by-step consultation on official portal submissions, biometric appointments, and interview readiness.",
  },
] as const;

const STANDARD_CATEGORIES = [
  "Tourist Visa Assistance",
  "Business Visa Assistance",
  "Student Visa Application Support",
  "Family Visit Visa Assistance",
  "Transit Visa Information",
  "Visa Document Checking",
  "Application Guidance",
];

const VISA_POPOUT_MEDIA: Record<
  string,
  { bg_image_url: string; subject_image_url: string }
> = {
  // Asia
  japan: {
    bg_image_url: "/images/intl-japan.jpg",
    subject_image_url: "/images/popout/subj-japan-pagoda.png",
  },
  china: {
    bg_image_url: "/images/real/china.jpg",
    subject_image_url: "/images/popout/subj-visa-china.png",
  },
  singapore: {
    bg_image_url: "/images/intl-asia.jpg",
    subject_image_url: "/images/popout/subj-visa-singapore.png",
  },
  malaysia: {
    bg_image_url: "/images/real/malaysia.jpg",
    subject_image_url: "",
  },
  thailand: {
    bg_image_url: "/images/real/thailand.jpg",
    subject_image_url: "",
  },
  "south-korea": {
    bg_image_url: "/images/real/south-korea.jpg",
    subject_image_url: "",
  },
  india: {
    bg_image_url: "/images/real/india.jpg",
    subject_image_url: "",
  },
  // Middle East
  uae: {
    bg_image_url: "/images/real/dubai.jpg",
    subject_image_url: "/images/popout/subj-visa-uae.png",
  },
  "saudi-arabia": {
    bg_image_url: "/images/real/saudi-arabia.jpg",
    subject_image_url: "",
  },
  qatar: {
    bg_image_url: "/images/real/qatar.jpg",
    subject_image_url: "",
  },
  oman: {
    bg_image_url: "/images/real/oman.jpg",
    subject_image_url: "",
  },
  kuwait: {
    bg_image_url: "/images/real/kuwait.jpg",
    subject_image_url: "",
  },
  // Europe
  "united-kingdom": {
    bg_image_url: "/images/real/uk.jpg",
    subject_image_url: "/images/popout/subj-visa-uk.png",
  },
  france: {
    bg_image_url: "/images/real/france.jpg",
    subject_image_url: "/images/popout/subj-visa-france.png",
  },
  switzerland: {
    bg_image_url: "/images/intl-europe.jpg",
    subject_image_url: "/images/popout/subj-visa-switzerland.png",
  },
  germany: {
    bg_image_url: "/images/real/germany.jpg",
    subject_image_url: "",
  },
  italy: {
    bg_image_url: "/images/real/italy.jpg",
    subject_image_url: "",
  },
  spain: {
    bg_image_url: "/images/real/spain.jpg",
    subject_image_url: "",
  },
  // Other
  australia: {
    bg_image_url: "/images/real/australia.jpg",
    subject_image_url: "/images/popout/subj-visa-australia.png",
  },
  "new-zealand": {
    bg_image_url: "/images/real/new-zealand.jpg",
    subject_image_url: "/images/popout/subj-visa-nz.png",
  },
  usa: {
    bg_image_url: "/images/real/usa.jpg",
    subject_image_url: "",
  },
  canada: {
    bg_image_url: "/images/real/canada.jpg",
    subject_image_url: "",
  },
};

function makeVisaCountry(
  id: number,
  data: Omit<
    VisaCountry,
    "id" | "supported_categories" | "is_published" | "bg_image_url" | "subject_image_url"
  > & {
    supported_categories?: string[];
    bg_image_url?: string;
    subject_image_url?: string;
  }
): VisaCountry {
  const media = VISA_POPOUT_MEDIA[data.slug] ?? {
    bg_image_url: "/images/popout/bg-japan-europe.jpg",
    subject_image_url: "",
  };
  return {
    id,
    ...data,
    bg_image_url: data.bg_image_url ?? media.bg_image_url,
    subject_image_url: data.subject_image_url ?? media.subject_image_url,
    supported_categories: data.supported_categories ?? STANDARD_CATEGORIES,
    is_published: true,
  };
}

export const SEED_VISA_COUNTRIES: VisaCountry[] = [
  // ================= ASIA (7) =================
  makeVisaCountry(1, {
    slug: "japan",
    country_name: "Japan",
    region: "Asia",
    flag_code: "JP",
    overview:
      "Sri Lankan passport holders require a prior visa to enter Japan for tourism, business, family visits, or transit. Applications in Sri Lanka are submitted through the Embassy of Japan in Colombo or its authorised visa application centre with a complete day-by-day schedule and verified financial proofs.",
    official_website_url: "https://www.lk.emb-japan.go.jp/itprtop_en/index.html",
    application_process: [
      { step: 1, title: "Eligibility & Visa Category Assessment", description: "Determine whether short-term tourist, business, visiting relatives, or transit visa fits your travel purpose." },
      { step: 2, title: "Document Preparation & Verification", description: "Compile passport, application form, day-by-day Japan itinerary, bank statements, and employment/business proof." },
      { step: 3, title: "Embassy / Centre Submission", description: "Submit physical documents at the designated counter in Colombo during official receiving hours." },
      { step: 4, title: "Assessment & Passport Collection", description: "Wait for Embassy review and collect your passport upon decision notification." },
    ],
    document_checklist: [
      "Original passport valid for at least 6 months with minimum 2 blank pages",
      "Completed and signed Japan Visa Application Form with recent 45mm x 35mm white-background photo",
      "Detailed day-by-day travel itinerary (Schedule of Stay)",
      "Confirmed flight itinerary and hotel booking confirmations",
      "Last 6 months personal/company bank statements certified by the bank",
      "Employment confirmation letter with leave approval, or Business Registration (BR) for self-employed",
      "Tax returns / salary slips (last 3 months) as supporting financial proof",
    ],
    government_fees_info:
      "Single-entry short-term visa fee is JPY 15,000 since 1 July 2026 (payable in LKR as published monthly by the Embassy of Japan in Colombo). Fee schedules are subject to official revision.",
    appointment_info:
      "Submissions are accepted Monday–Friday during published morning hours at the Embassy of Japan in Colombo or authorised submission partner. Advance slot verification is advised during cherry blossom (Mar–Apr) and autumn (Oct–Nov) peaks.",
    processing_time_info:
      "Standard processing is typically 5 to 7 working days from the date of acceptance, though additional scrutiny may extend timelines.",
    faqs: [
      { question: "Should I buy non-refundable flight tickets before my Japan visa is approved?", answer: "We recommend submitting a verifiable flight reservation itinerary rather than purchasing non-refundable tickets until the Embassy issues a decision." },
      { question: "Does elsewhere guarantee Japan visa approval?", answer: "No. Visa approval rests exclusively with the Embassy of Japan. elsewhere ensures your file is accurate, complete, and aligned with published guidelines." },
    ],
  }),
  makeVisaCountry(2, {
    slug: "china",
    country_name: "China",
    region: "Asia",
    flag_code: "CN",
    overview:
      "Sri Lankan travellers visiting Mainland China for tourism (L visa), business (M visa), study (X visa), or family visits (Q/S visa) must complete the China Online Visa Application (COVA) form and submit biometrics where required at the Embassy of the People's Republic of China in Colombo.",
    official_website_url: "https://lk.china-embassy.gov.cn/eng/",
    application_process: [
      { step: 1, title: "Online COVA Form Completion", description: "Complete the China Online Visa Application (COVA) accurately matching passport bio-data." },
      { step: 2, title: "Supporting Document Audit", description: "Prepare round-trip bookings, hotel confirmations or official Chinese invitation letter, and financial records." },
      { step: 3, title: "Submission & Biometrics", description: "Submit printed COVA packet and original passport at the Consular Section in Colombo." },
      { step: 4, title: "Decision & Collection", description: "Collect passport on the slip date issued by the Consular office." },
    ],
    document_checklist: [
      "Valid passport (minimum 6 months validity, at least 2 blank visa pages)",
      "Printed & signed COVA application form with compliant digital photo",
      "Round-trip flight booking and hotel reservations covering entire stay (or official Invitation Letter for M/Q visas)",
      "Recent 6 months bank statements and proof of employment or business registration",
      "Copy of previous Chinese visas (if applicable)",
    ],
    government_fees_info:
      "Published Embassy fees vary by single, double, or multiple entry and nationality (typically published in LKR at the Colombo Consular Office).",
    appointment_info:
      "Check official Colombo Consular office walk-in or appointment slots prior to submission; fingerprint collection applies to most applicants aged 14–70.",
    processing_time_info:
      "Typically 4 working days for regular service; express services may be available at official discretion.",
    faqs: [
      { question: "Do I need an invitation letter for a China Business (M) visa?", answer: "Yes, business applicants require an official invitation letter from a trade partner or registered entity in China." },
    ],
  }),
  makeVisaCountry(3, {
    slug: "singapore",
    country_name: "Singapore",
    region: "Asia",
    flag_code: "SG",
    overview:
      "Sri Lankan citizens require an entry visa before travelling to Singapore, alongside submitting the Singapore Arrival Card (SG Arrival Card) within 3 days prior to arrival. Applications are processed via Immigration & Checkpoints Authority (ICA) authorised visa agents or local contacts in Singapore.",
    official_website_url: "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements",
    application_process: [
      { step: 1, title: "Form 14A & Document Review", description: "Complete ICA Form 14A and verify photo dimensions, passport validity, and employment/financial proofs." },
      { step: 2, title: "Authorised Submission", description: "Lodge application through authorised Singapore visa channel or local Singapore sponsor (Form V39A where required)." },
      { step: 3, title: "e-Visa Issuance", description: "Upon ICA approval, receive electronic visa PDF to carry alongside your passport." },
      { step: 4, title: "SG Arrival Card", description: "Submit mandatory electronic SG Arrival Card within 72 hours before arrival." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months from date of entry into Singapore",
      "Completed Form 14A signed by applicant",
      "Recent passport-sized colour photograph (matte/semi-matte finish, white background)",
      "Confirmed return flight itinerary and hotel reservation",
      "Employment letter / Business Registration & 3–6 months bank statements",
      "Letter of Introduction (Form V39A) if requested by ICA",
    ],
    government_fees_info:
      "Official ICA visa processing fee is SGD 30 (non-refundable), excluding any authorised submission centre service charges.",
    appointment_info:
      "No personal embassy interview is typically required; submissions are lodged electronically via authorised channels.",
    processing_time_info:
      "Generally 3 to 5 working days (excluding day of submission, weekends, and Singapore public holidays).",
    faqs: [
      { question: "Is the SG Arrival Card the same as a Singapore Visa?", answer: "No. The SG Arrival Card is a mandatory free health and travel declaration submitted 3 days before arrival and does not replace an entry visa." },
    ],
  }),
  makeVisaCountry(4, {
    slug: "malaysia",
    country_name: "Malaysia",
    region: "Asia",
    flag_code: "MY",
    overview:
      "Sri Lankan passport holders can apply for a Malaysia eVISA online via the official Immigration Department of Malaysia portal for tourism, business, or social visits, and must complete the Malaysia Digital Arrival Card (MDAC) before travel.",
    official_website_url: "https://malaysiavisa.imi.gov.my/",
    application_process: [
      { step: 1, title: "Document Scan Preparation", description: "Prepare high-resolution scans of passport bio page, recent photo, flight & hotel bookings, and bank statement." },
      { step: 2, title: "Official eVISA Portal Submission", description: "Submit accurate application via the official Malaysia Immigration eVISA system." },
      { step: 3, title: "eVISA Printout & MDAC", description: "Download and print the approved eVISA and submit the Malaysia Digital Arrival Card within 3 days prior to arrival." },
    ],
    document_checklist: [
      "Passport with minimum 6 months validity",
      "Recent studio-quality passport photograph (white background)",
      "Confirmed return flight ticket and accommodation booking",
      "Recent 3 months bank statements showing sufficient funds",
      "Birth certificate for minors travelling with parents",
    ],
    government_fees_info:
      "Published official eVISA government fee and processing charges are payable online via the Malaysia Immigration portal (varies by entry type).",
    appointment_info:
      "Fully online for eligible eVISA categories; High Commission in Colombo handles sticker visas or special categories where required.",
    processing_time_info:
      "Usually 2 to 5 working days for standard eVISA applications (excluding Malaysian public holidays).",
    faqs: [
      { question: "Must I print my Malaysia eVISA?", answer: "Yes, travellers should carry a clear printed copy of the eVISA along with proof of return flight and hotel booking for immigration inspection." },
    ],
  }),
  makeVisaCountry(5, {
    slug: "thailand",
    country_name: "Thailand",
    region: "Asia",
    flag_code: "TH",
    overview:
      "Sri Lankans need a visa before travelling to Thailand. This rule changed on 15 September 2026 — a new 30-day visa-free deal between Sri Lanka and Thailand has been signed, but it has not started yet. Until it begins, Sri Lankan passport holders must apply online through the official Royal Thai Embassy e-Visa portal before departure.",
    official_website_url: "https://www.thaievisa.go.th/",
    application_process: [
      { step: 1, title: "Entry Rule & Category Check", description: "Confirm the latest Royal Thai Embassy advisory for your travel dates and select tourist, business, transit, or student e-Visa." },
      { step: 2, title: "e-Visa File Preparation", description: "Compile passport scans, flight and hotel bookings, financial proof, and any required invitation letter." },
      { step: 3, title: "Online Submission & Approval", description: "Lodge your application via the official Royal Thai Embassy e-Visa portal (thaievisa.go.th) and download your electronic approval before flying." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months",
      "Confirmed return flight ticket and proof of accommodation",
      "Proof of adequate funds (recent bank statements showing required balance)",
      "Employment/business letter or university/host invitation letter (for business or student visas)",
      "Digital passport photo meeting Thai e-Visa specifications",
    ],
    government_fees_info:
      "Single-entry tourist e-Visa fee is approximately USD 40 (or the LKR equivalent published by the Royal Thai Embassy in Colombo). Check the embassy website before applying as fees and visa-free launch dates can change.",
    appointment_info:
      "Most visa categories are submitted online via thaievisa.go.th without an in-person embassy visit unless specifically summoned.",
    processing_time_info:
      "Typically 5 to 10 working days for e-Visa categories through the Royal Thai Embassy in Colombo.",
    faqs: [
      { question: "Can Sri Lankans visit Thailand without a visa right now?", answer: "No — Sri Lankans need a visa before travelling to Thailand. This changed on 15 September 2026. A new 30-day visa-free deal has been signed, but it has not started yet. We always verify the latest Royal Thai Embassy notice before you apply." },
    ],
  }),
  makeVisaCountry(6, {
    slug: "south-korea",
    country_name: "South Korea",
    region: "Asia",
    flag_code: "KR",
    overview:
      "Sri Lankan passport holders require a visa to visit South Korea for tourism (C-3-9), short-term business (C-3-4), study (D-2/D-4), or visiting family. Applications are lodged through the Embassy of the Republic of Korea in Colombo.",
    official_website_url: "https://www.visa.go.kr/",
    application_process: [
      { step: 1, title: "Category & Financial Assessment", description: "Review C-3 tourist, business, or D-series study criteria and prepare financial/tax documentation." },
      { step: 2, title: "Application Form & Translation Check", description: "Complete Korea visa form, itinerary, and obtain certified translations where needed." },
      { step: 3, title: "Embassy Submission", description: "Submit full document bundle at the Embassy of the Republic of Korea in Colombo." },
      { step: 4, title: "Online Visa Grant Notice", description: "Track status via the Korea Visa Portal and print the official Visa Grant Notice upon approval." },
    ],
    document_checklist: [
      "Original passport valid for at least 6 months + copies of prior Organisation for Economic Co-operation and Development (OECD) / travel visas",
      "Completed Visa Application Form with 35mm x 45mm white-background photograph",
      "6 months personal bank statements with bank certification & balance confirmation",
      "Employment letter with salary breakdown, EPF/ETF history or Business Registration & Tax clearance",
      "Detailed day-by-day South Korea travel itinerary, flight & hotel reservations",
    ],
    government_fees_info:
      "Single-entry short-term visa (up to 90 days) is typically USD 40 (payable in LKR as set by the Embassy of the Republic of Korea in Colombo).",
    appointment_info:
      "Embassy submission slots and walk-in hours are published on the Colombo Embassy website; plan at least 4–6 weeks ahead of travel.",
    processing_time_info:
      "Typically 10 to 15 working days from submission, longer during peak cherry blossom and autumn seasons.",
    faqs: [
      { question: "Are South Korean visas issued as passport stickers?", answer: "South Korea issues an electronic Visa Grant Notice verifiable online via visa.go.kr; carry a printed copy during travel." },
    ],
  }),
  makeVisaCountry(7, {
    slug: "india",
    country_name: "India",
    region: "Asia",
    flag_code: "IN",
    overview:
      "Sri Lankan citizens can conveniently apply for an Indian e-Visa (e-Tourist, e-Business, e-Medical, e-Conference) online through the official Government of India portal, or lodge regular sticker visa applications through the High Commission of India's authorised centre in Colombo.",
    official_website_url: "https://indianvisaonline.gov.in/evisa/tvoa.html",
    application_process: [
      { step: 1, title: "Select e-Visa vs Regular Visa", description: "Choose 30-day, 1-year, or 5-year e-Tourist / e-Business visa or regular sticker visa based on travel needs." },
      { step: 2, title: "Online Application & Document Upload", description: "Upload passport bio page, compliant square photo, and business card/hospital letter where applicable." },
      { step: 3, title: "Electronic Travel Authorisation (ETA)", description: "Receive ETA by email and carry a printed copy to present upon arrival at authorised Indian airports/seaports." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months from arrival with minimum 2 blank pages",
      "Digital front-facing colour photograph (white background)",
      "Clear PDF scan of passport biographical page",
      "Business card / invitation letter (for e-Business) or hospital letter (for e-Medical)",
      "Return/onward flight itinerary and accommodation details",
    ],
    government_fees_info:
      "India periodically offers special or concessional e-Tourist visa fees for Sri Lankan passport holders; exact published fees are displayed on indianvisaonline.gov.in at submission.",
    appointment_info:
      "e-Visas require no appointment; regular sticker visas require submission at the India Visa Service (IVS) / High Commission centre in Colombo.",
    processing_time_info:
      "Typically 72 hours (3–4 working days) for Indian e-Visa; apply at least 4 days prior to travel.",
    faqs: [
      { question: "Can I enter India at any port with an e-Visa?", answer: "e-Visas are valid at designated Indian international airports and seaports listed on the official portal (e.g., Chennai, Delhi, Mumbai, Bengaluru, Kochi)." },
    ],
  }),

  // ================= MIDDLE EAST (5) =================
  makeVisaCountry(8, {
    slug: "uae",
    country_name: "United Arab Emirates (UAE)",
    region: "Middle East",
    flag_code: "AE",
    overview:
      "Travellers from Sri Lanka heading to Dubai, Abu Dhabi, or other Emirates for tourism (30-day or 60-day single/multiple entry), transit (48/96 hours), or business require a pre-arranged UAE e-Visa sponsored through authorised airlines, UAE tour operators, or licensed travel partners.",
    official_website_url: "https://u.ae/en/information-and-services/visa-and-emirates-id",
    application_process: [
      { step: 1, title: "Choose Duration & Entry Type", description: "Select 48/96-hour transit, 30-day, or 60-day single/multiple entry tourist visa." },
      { step: 2, title: "Digital Document Check", description: "Verify passport scan clarity, photo specs, return flights, and hotel/host details." },
      { step: 3, title: "Authorised Sponsor Filing", description: "Application is lodged via an authorised UAE immigration channel — the General Directorate of Residency and Foreigners Affairs (GDRFA) for Dubai, or the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) for other Emirates." },
      { step: 4, title: "PDF e-Visa Delivery", description: "Receive approved UAE e-Visa electronically prior to departure." },
    ],
    document_checklist: [
      "Clear colour scan of passport bio page (minimum 6 months validity)",
      "Recent colour passport photograph on white background",
      "Confirmed return flight itinerary and hotel booking (or UAE resident host Emirates ID + tenancy contract)",
      "Bank statement / financial proof if requested by immigration",
      "Travel medical insurance covering UAE stay",
    ],
    government_fees_info:
      "Official ICP/GDRFA visa fees depend on 30-day vs 60-day and single vs multiple entry, plus authorised sponsor/typing charges.",
    appointment_info:
      "Fully digital process — no embassy appointment required for tourist e-Visas.",
    processing_time_info:
      "Generally 3 to 5 UAE working days (Monday–Friday), subject to immigration security clearance.",
    faqs: [
      { question: "Can elsewhere arrange both my Dubai holiday package and UAE tourist visa support?", answer: "Yes, we coordinate complete UAE holiday itineraries alongside compliant visa documentation support through authorised partners." },
    ],
  }),
  makeVisaCountry(9, {
    slug: "saudi-arabia",
    country_name: "Saudi Arabia",
    region: "Middle East",
    flag_code: "SA",
    overview:
      "Saudi Arabia issues tourist, business, family visit, transit/stopover, and pilgrimage visas via the official Ministry of Foreign Affairs (MOFA) platform, VFS Tasheer (Saudi Arabia's authorised visa and biometric submission centre in Sri Lanka), or eligible e-Visa pathways for holders of valid US, UK, or Schengen visas.",
    official_website_url: "https://visa.visitsaudi.com/",
    application_process: [
      { step: 1, title: "Eligibility Check", description: "Verify whether you qualify for Saudi e-Visa / Stopover Visa or require VFS Tasheer biometric submission in Colombo." },
      { step: 2, title: "MOFA / Tasheer Application", description: "Complete online visa registration, mandatory medical insurance selection, and invitation verification." },
      { step: 3, title: "Biometrics & Submission", description: "Attend scheduled VFS Tasheer appointment if required." },
      { step: 4, title: "Visa Issuance", description: "Receive electronic visa or stamped passport upon Embassy decision." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months",
      "Recent white-background passport photograph",
      "Proof of accommodation, return flights, and financial means",
      "Saudi Chamber-attested invitation letter (for Business) or MOFA family visit approval",
      "Valid US/UK/Schengen visa copy (if applying under qualifying e-Visa route)",
    ],
    government_fees_info:
      "Published Saudi MOFA visa and mandatory health insurance fees vary by category (Visit Saudi e-Visa ~SAR 395–535 including insurance; embassy/Tasheer fees vary).",
    appointment_info:
      "Biometric appointments for Sri Lankan embassy filings are booked online via VFS Tasheer Colombo.",
    processing_time_info:
      "24–72 hours for qualifying e-Visas; 5–10 working days for VFS Tasheer embassy submissions.",
    faqs: [
      { question: "Is travel health insurance mandatory for Saudi visas?", answer: "Yes, Saudi immigration bundles approved medical insurance into the official visa issuance process." },
    ],
  }),
  makeVisaCountry(10, {
    slug: "qatar",
    country_name: "Qatar",
    region: "Middle East",
    flag_code: "QA",
    overview:
      "Sri Lankan travellers visiting Doha for tourism, transit stopovers, or business apply through Qatar's official Hayya platform — A1 Tourist Visa or A3 Electronic Travel Authorisation (ETA) for qualifying visa holders — or via Qatar Airways Discover Qatar hotel packages.",
    official_website_url: "https://hayya.qa/",
    application_process: [
      { step: 1, title: "Select Hayya Visa Category", description: "Identify A1 Tourist Visa, A3 ETA, or Family/Business visa via official Hayya portal." },
      { step: 2, title: "Accommodation & Document Upload", description: "Verify Discover Qatar / hotel booking, passport scan, and photo." },
      { step: 3, title: "Approval & Entry Permit", description: "Receive approved Hayya entry permit by email before boarding." },
    ],
    document_checklist: [
      "Passport valid for minimum 3–6 months depending on category",
      "Confirmed return flight and Discover Qatar / approved hotel booking",
      "Recent colour photograph",
      "Health insurance policy covering Qatar",
      "Proof of funds or qualifying valid US/UK/Schengen/Australia/Canada visa (for A3 ETA)",
    ],
    government_fees_info:
      "Published Hayya A1/A3 visa fee is typically QAR 100 payable online on the official Hayya portal once approved.",
    appointment_info: "Online digital submission via hayya.qa; no in-person appointment needed for tourist categories.",
    processing_time_info: "Typically 3 to 7 working days via the Hayya platform.",
    faqs: [
      { question: "Do I need a Discover Qatar hotel booking for a Qatar tourist visa?", answer: "Certain Hayya A1 tourist categories require hotel bookings through Discover Qatar; we confirm the active requirement before you book." },
    ],
  }),
  makeVisaCountry(11, {
    slug: "oman",
    country_name: "Oman",
    region: "Middle East",
    flag_code: "OM",
    overview:
      "Royal Oman Police (ROP) operates an official online eVisa platform for tourist (10-day or 30-day), business, and family visit applications. Sri Lankan travellers can apply without an Omani sponsor if they hold a valid, used visa or residence permit from the US, UK, Schengen Area, Canada, Australia, or Japan, or eligible Gulf Cooperation Council (GCC) residency; otherwise, a local Omani sponsor is required.",
    official_website_url: "https://evisa.rop.gov.om/",
    application_process: [
      { step: 1, title: "Confirm Sponsored vs Unsponsored Route", description: "Check whether you qualify without a sponsor using a valid, used US, UK, Schengen, Canada, Australia, or Japan visa/residence permit or eligible GCC residency — or arrange an Omani local sponsor." },
      { step: 2, title: "Royal Oman Police (ROP) Portal Filing", description: "Submit passport bio scan, photo, travel bookings, and qualifying visa or sponsor credentials on evisa.rop.gov.om." },
      { step: 3, title: "eVisa Printout", description: "Download and carry a printed copy of your Oman eVisa for entry." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months",
      "Digital passport photo (white background)",
      "Confirmed return air ticket and hotel booking",
      "Valid, used US/UK/Schengen/Canada/Australia/Japan visa or residence permit, eligible GCC residency, OR Omani local sponsor documentation",
    ],
    government_fees_info:
      "Published Royal Oman Police eVisa fees are approximately OMR 5 (10-day) to OMR 20 (30-day single entry).",
    appointment_info: "Online via the Royal Oman Police eVisa portal; the Embassy of Oman in Colombo handles special diplomatic or document attestation cases.",
    processing_time_info: "Typically 2 to 5 working days.",
    faqs: [
      { question: "Can Oman eVisas be extended?", answer: "Extensions are governed strictly by Royal Oman Police rules at the time of stay; check before booking extended trips." },
    ],
  }),
  makeVisaCountry(12, {
    slug: "kuwait",
    country_name: "Kuwait",
    region: "Middle East",
    flag_code: "KW",
    overview:
      "Sri Lankan nationals visiting Kuwait for tourism, business, or family visits require an entry visa arranged either via Kuwait's official e-Visa portal (for eligible Gulf Cooperation Council (GCC) residents) or via a local Kuwaiti hotel, corporate, or family sponsor through the Kuwait Ministry of Interior (MOI).",
    official_website_url: "https://evisa.moi.gov.kw/",
    application_process: [
      { step: 1, title: "Sponsor & Eligibility Verification", description: "Confirm hotel, business, or family sponsor requirements under Kuwait Ministry of Interior (MOI) rules." },
      { step: 2, title: "Document Preparation & Authentication", description: "Prepare passport scans, employment/financial proof, and your sponsor's No Objection Certificate (NOC)." },
      { step: 3, title: "MOI Approval & Embassy Endorsement", description: "Obtain the Ministry of Interior entry permit and complete Embassy verification if applicable." },
    ],
    document_checklist: [
      "Passport valid for at least 6 months",
      "Passport-sized colour photographs",
      "Kuwait sponsor invitation / hotel sponsorship confirmation",
      "Return flight itinerary and financial/employment documentation",
    ],
    government_fees_info:
      "Official Kuwait Ministry of Interior visa fee is approximately KWD 3 for standard visit visas (excluding sponsor/courier charges).",
    appointment_info: "Embassy of Kuwait in Colombo appointments apply only where physical endorsement or document attestation is required.",
    processing_time_info: "Typically 5 to 10 working days depending on MOI clearance.",
    faqs: [
      { question: "Can I apply for a Kuwait tourist visa without a sponsor?", answer: "Unless you hold eligible GCC residency for the MOI e-Visa, most Sri Lankan visitors require a licensed Kuwaiti hotel or local sponsor." },
    ],
  }),

  // ================= EUROPE (6) =================
  makeVisaCountry(13, {
    slug: "united-kingdom",
    country_name: "United Kingdom",
    region: "Europe",
    flag_code: "GB",
    overview:
      "Sri Lankan citizens require a UK Standard Visitor Visa (6 months, 2, 5, or 10 years), Student Visa, or Business Visit Visa to enter the United Kingdom. Applications are completed online via GOV.UK (UK Visas and Immigration, or UKVI) followed by biometric enrolment at VFS Global (the UK's authorised visa application centre in Colombo).",
    official_website_url: "https://www.gov.uk/standard-visitor",
    application_process: [
      { step: 1, title: "Profile & Ties Assessment", description: "Review strong home-country ties, financial history, travel purpose, and host details." },
      { step: 2, title: "GOV.UK Online Application", description: "Complete the UK Visas and Immigration (UKVI) form accurately and pay the official UKVI fee." },
      { step: 3, title: "Document Upload & VFS Colombo Biometrics", description: "Upload organised supporting PDFs and attend VFS Global Colombo for fingerprints and photograph." },
      { step: 4, title: "UKVI Decision & Passport Return", description: "Track notification and collect passport / eVisa instructions." },
    ],
    document_checklist: [
      "Valid passport + previous passports showing travel history",
      "Online UKVI application summary & VFS appointment confirmation",
      "6 months personal bank statements + source-of-funds explanation for any large deposits",
      "Employment letter confirming role, salary, leave approval OR Business Registration, audited accounts & tax filings",
      "Property deeds / family ties documents in Sri Lanka",
      "Hotel bookings OR UK host invitation letter, passport/Biometric Residence Permit (BRP) or eVisa share code & proof of address",
    ],
    government_fees_info:
      "Published UK Visas and Immigration (UKVI) fee for a 6-month Standard Visitor Visa is GBP 135 since 8 April 2026 (subject to UK Home Office updates); optional Priority services carry additional official fees.",
    appointment_info:
      "Biometric appointments are scheduled online at VFS Global Colombo (access slots fill quickly during May–August and December).",
    processing_time_info:
      "Standard UKVI processing is approximately 15 working days (3 weeks) from biometric appointment.",
    faqs: [
      { question: "Do I need to submit flight bookings for a UK Visitor Visa?", answer: "UKVI explicitly advises not to pay for non-refundable travel before receiving your visa; a proposed travel itinerary is sufficient." },
    ],
  }),
  makeVisaCountry(14, {
    slug: "france",
    country_name: "France",
    region: "Europe",
    flag_code: "FR",
    overview:
      "France is part of the Schengen Area. Sri Lankan travellers whose main destination or longest stay is France apply via France-Visas and submit biometrics at the Embassy of France / authorised visa centre in Colombo.",
    official_website_url: "https://france-visas.gouv.fr/",
    application_process: [
      { step: 1, title: "Schengen Main-Destination Check", description: "Confirm France is your primary destination or first entry point for equal-length stays." },
      { step: 2, title: "France-Visas Online Form", description: "Complete the official France-Visas application and generate the receipt & checklist." },
      { step: 3, title: "Supporting File & Travel Insurance", description: "Arrange EUR 30,000 Schengen-compliant travel medical insurance, accommodation, flight reservations, and financial proof." },
      { step: 4, title: "Biometrics Appointment in Colombo", description: "Submit physical file and biometrics in Colombo and await Embassy decision." },
    ],
    document_checklist: [
      "Passport issued within last 10 years, valid 3+ months beyond Schengen departure",
      "Signed France-Visas application form & International Civil Aviation Organization (ICAO) biometric photographs",
      "Schengen travel medical insurance (minimum coverage EUR 30,000 across all Schengen states)",
      "Flight itinerary & hotel bookings for every night in the Schengen Area",
      "Last 3–6 months bank statements, salary slips, employment/BR & tax records",
      "Cover letter detailing full Europe itinerary",
    ],
    government_fees_info:
      "Standard Schengen Short-Stay (Type C) visa fee is EUR 90 for adults and EUR 45 for children aged 6–12 (payable in LKR at the official exchange rate).",
    appointment_info:
      "Advance appointment required via the official France-Visas / Colombo Embassy portal. Apply up to 6 months before travel (minimum 3–4 weeks prior).",
    processing_time_info:
      "Typically 15 calendar days from submission, extendable up to 45 days in individual cases.",
    faqs: [
      { question: "Can I visit other European countries with a France Schengen visa?", answer: "Yes, a valid Schengen short-stay visa permits travel across all Schengen member states provided France remains your main destination." },
    ],
  }),
  makeVisaCountry(15, {
    slug: "germany",
    country_name: "Germany",
    region: "Europe",
    flag_code: "DE",
    overview:
      "Sri Lankan applicants travelling to Germany for tourism, trade fairs, business meetings, or study apply under Schengen (short-stay) or National Visa (long-stay) rules through VIDEX (Germany's official online visa application form) and VFS Global (authorised visa submission centre) or the Embassy of Germany in Colombo.",
    official_website_url: "https://colombo.diplo.de/",
    application_process: [
      { step: 1, title: "VIDEX Online Form", description: "Complete the German Federal Foreign Office VIDEX Schengen form cleanly with barcode printout." },
      { step: 2, title: "Checklist & Insurance Audit", description: "Verify EUR 30,000 medical insurance, formal Verpflichtungserklärung (if sponsored), bank statements, and itinerary." },
      { step: 3, title: "VFS Global / Embassy Biometrics", description: "Attend scheduled biometric submission in Colombo." },
      { step: 4, title: "Decision & Passport Retrieval", description: "Receive SMS/email notification once the German Embassy concludes assessment." },
    ],
    document_checklist: [
      "Valid passport (less than 10 years old, 3+ months validity post-return)",
      "Printed VIDEX application form + biometric photos",
      "Schengen travel medical insurance (minimum EUR 30,000)",
      "Round-trip flight reservation & hotel bookings / trade fair registration / host invitation",
      "6 months bank statements, employment proof with leave approval, or business & tax records",
    ],
    government_fees_info:
      "Standard Schengen fee is EUR 90 (adults) / EUR 45 (ages 6–12) plus VFS Global service fee; National visas (study/work) are EUR 75.",
    appointment_info:
      "Mandatory online booking via VFS Global Colombo (short-stay) or Embassy appointment waitlist (national visas).",
    processing_time_info:
      "Approximately 15 calendar days for Schengen short-stay visas; longer for National student/employment visas.",
    faqs: [
      { question: "Do trade fair visitors need an exhibitor/visitor pass?", answer: "Yes, business travellers attending German trade fairs should include fair tickets, company letter, and German counterpart confirmation." },
    ],
  }),
  makeVisaCountry(16, {
    slug: "italy",
    country_name: "Italy",
    region: "Europe",
    flag_code: "IT",
    overview:
      "Italy Schengen visa applications from Sri Lanka for tourism, business, cultural visits, or family invitations are lodged through VFS Global Colombo (Italy's authorised visa application centre) for assessment by the Embassy of Italy in Colombo.",
    official_website_url: "https://ambcolombo.esteri.it/en/",
    application_process: [
      { step: 1, title: "Itinerary & Document Alignment", description: "Structure Italy-focused itinerary, accommodation bookings, and financial documentation." },
      { step: 2, title: "Schengen Form & Insurance", description: "Prepare completed Schengen application form and EUR 30,000 travel health insurance." },
      { step: 3, title: "VFS Global Colombo Submission", description: "Submit physical documents and biometrics at VFS Global Colombo." },
    ],
    document_checklist: [
      "Valid passport with at least 2 blank pages",
      "Completed Schengen visa form & International Civil Aviation Organization (ICAO) biometric photographs",
      "EUR 30,000 Schengen travel medical insurance",
      "Flight reservation & hotel vouchers / Lettera di Invito from Italian host",
      "Bank statements (last 6 months), employment/business records, and Sri Lanka civil ties",
    ],
    government_fees_info:
      "Standard Schengen Short-Stay fee is EUR 90 (adults) / EUR 45 (ages 6–12), payable in LKR alongside VFS service charges.",
    appointment_info: "Mandatory appointment booking via VFS Global Italy Visa Application Centre in Colombo.",
    processing_time_info: "Usually 15 calendar days, potentially up to 30–45 days during peak European summer.",
    faqs: [
      { question: "How early can I apply for an Italy Schengen visa?", answer: "You can lodge your Schengen application up to 6 months prior to your planned departure date." },
    ],
  }),
  makeVisaCountry(17, {
    slug: "spain",
    country_name: "Spain",
    region: "Europe",
    flag_code: "ES",
    overview:
      "Spain Schengen visas for Sri Lankan residents are handled via Spain's authorised representation or BLS International (Spain's official visa application partner) serving Sri Lanka, with certain national visa categories routed through the Consulate General in Mumbai or New Delhi.",
    official_website_url: "https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Visados.aspx",
    application_process: [
      { step: 1, title: "Verify Active Representation Channel", description: "Confirm current Colombo representation / BLS submission protocol for your Spain visa category." },
      { step: 2, title: "Complete Schengen Application Packet", description: "Compile itinerary, EUR 30,000 insurance, flights, accommodation, and financial/employment proofs." },
      { step: 3, title: "Biometrics & Submission", description: "Attend biometric appointment and track passport return." },
    ],
    document_checklist: [
      "Valid passport meeting Schengen 10-year and 3-month post-return validity rules",
      "Completed Schengen Visa Application Form + compliant photos",
      "Travel medical insurance covering at least EUR 30,000",
      "Confirmed hotel & flight reservations across Spain/Schengen",
      "6 months bank statements, income proof, and employer/business verification",
    ],
    government_fees_info:
      "Standard Schengen visa fee is EUR 90 (adults) / EUR 45 (children 6–12) plus authorised centre handling fees.",
    appointment_info: "Advance appointment required; apply at least 6–8 weeks prior to travel due to courier/consular transit.",
    processing_time_info: "Typically 15 to 30 calendar days from receipt by the deciding Spanish mission.",
    faqs: [
      { question: "Does elsewhere verify the latest Spain submission centre for Sri Lanka?", answer: "Yes, we verify current Schengen representation arrangements in Colombo prior to scheduling your submission." },
    ],
  }),
  makeVisaCountry(18, {
    slug: "switzerland",
    country_name: "Switzerland",
    region: "Europe",
    flag_code: "CH",
    overview:
      "Sri Lankan travellers heading to Switzerland for alpine holidays, business, or family visits submit Schengen applications through the Embassy of Switzerland in Colombo or VFS Global (authorised visa application centre) using the official Swiss online visa system.",
    official_website_url: "https://www.swiss-visa.ch/",
    application_process: [
      { step: 1, title: "Online Swiss Visa Registration", description: "Complete your Schengen visa form on swiss-visa.ch and book your Colombo appointment." },
      { step: 2, title: "Document & Financial Verification", description: "Audit bank balances, employment leave letters, Swiss Rail/hotel plans, and EUR 30,000 insurance." },
      { step: 3, title: "Biometric Submission", description: "Submit physical file and fingerprints at the designated Colombo centre." },
    ],
    document_checklist: [
      "Valid passport + copies of previous Schengen/UK/US visas",
      "Signed swiss-visa.ch application form & 2 biometric photos",
      "EUR 30,000 Schengen medical insurance certificate",
      "Detailed Switzerland itinerary, flight & hotel reservations",
      "Last 6 months bank statements, salary slips, employment letter or business registration & tax proof",
    ],
    government_fees_info:
      "Published Schengen fee is EUR 90 for adults and EUR 45 for children aged 6–12 (payable in LKR at official rate).",
    appointment_info: "Online appointment via swiss-visa.ch / VFS Colombo required well ahead of summer and winter travel peaks.",
    processing_time_info: "Typically 15 calendar days from submission at the Embassy of Switzerland in Colombo.",
    faqs: [
      { question: "Is Switzerland in the Schengen Area?", answer: "Yes, Switzerland is a Schengen member state, so standard Schengen short-stay rules apply." },
    ],
  }),

  // ================= OTHER DESTINATIONS (4) =================
  makeVisaCountry(19, {
    slug: "australia",
    country_name: "Australia",
    region: "Other",
    flag_code: "AU",
    overview:
      "Australia operates a fully digital visa system via ImmiAccount for Visitor Visas (Subclass 600 — Tourist, Sponsored Family, Business Visitor) and Student Visas (Subclass 500). Sri Lankan applicants complete biometric collection at VFS Global Colombo (Australia's authorised biometric centre) after online lodgement.",
    official_website_url: "https://immi.homeaffairs.gov.au/",
    application_process: [
      { step: 1, title: "ImmiAccount Preparation", description: "Assess Subclass 600 stream (Tourist / Family / Business) or Subclass 500 student requirements." },
      { step: 2, title: "Comprehensive Digital Evidence Packet", description: "Assemble identity, financial stability, employment/business ties, and travel itinerary PDFs." },
      { step: 3, title: "Online Lodgement & Biometrics Letter", description: "Submit via ImmiAccount, receive Biometrics Requirement Letter, and complete biometrics at VFS Global Colombo within 14 days." },
      { step: 4, title: "Electronic Visa Grant Notice", description: "Receive digital visa grant linked electronically to your passport number (no passport label required)." },
    ],
    document_checklist: [
      "Passport bio page and all stamped/visa pages scanned in colour",
      "National Identity Card (NIC) & family composition details (Form 54 where applicable)",
      "6 months bank statements, fixed deposits, salary slips & tax returns",
      "Employment letter confirming approved leave OR Business Registration & financial statements",
      "Detailed Australia itinerary, hotel bookings, or Australian host invitation & citizenship / Permanent Residency (PR) proof",
      "Health examination (if requested for longer stays or age 75+)",
    ],
    government_fees_info:
      "Published Department of Home Affairs fee for Visitor Visa (Subclass 600) starts from AUD 250 since 1 July 2026 (subject to official annual updates), plus VFS Global biometrics service fee.",
    appointment_info:
      "Biometrics appointment at VFS Global Colombo is booked immediately after receiving the ImmiAccount biometrics letter.",
    processing_time_info:
      "Published global processing times typically range from 15 to 35 days depending on season and individual profile completeness.",
    faqs: [
      { question: "Does Australia put a visa sticker in my passport?", answer: "No. Australian visas are completely digital and linked electronically to your passport number." },
    ],
  }),
  makeVisaCountry(20, {
    slug: "new-zealand",
    country_name: "New Zealand",
    region: "Other",
    flag_code: "NZ",
    overview:
      "Sri Lankan citizens visiting New Zealand for holidays, visiting family, business, or study apply online through Immigration New Zealand (INZ) using a RealMe account. Most visitor applications are entirely paperless.",
    official_website_url: "https://www.immigration.govt.nz/",
    application_process: [
      { step: 1, title: "Visa Stream & Financial Review", description: "Confirm Visitor Visa requirements, genuine-tourist evidence, and funding minimums (NZD 1,000/month or NZD 400 with prepaid accommodation)." },
      { step: 2, title: "Online RealMe Application", description: "Upload certified scans of identity, employment/home ties, bank statements, and itinerary." },
      { step: 3, title: "eVisa Grant Letter", description: "Download your electronic eVisa letter once approved by Immigration New Zealand." },
    ],
    document_checklist: [
      "Colour scan of valid passport bio page & travel history",
      "Digital passport photo complying with INZ specifications",
      "6 months bank statements and proof of ongoing income / employment leave",
      "Travel itinerary, flight/hotel bookings, or New Zealand Sponsorship Form (INZ 1025)",
      "Medical / chest X-ray certificate if staying over 6 months",
    ],
    government_fees_info:
      "Published Immigration New Zealand Visitor Visa fee + International Visitor Conservation and Tourism Levy (IVL) total approximately NZD 441 (subject to INZ updates).",
    appointment_info: "Online lodgement via immigration.govt.nz; passport verification via VFS Global (authorised visa centre) only if explicitly requested by Immigration New Zealand (INZ).",
    processing_time_info: "Typically 3 to 6 weeks depending on seasonal volume.",
    faqs: [
      { question: "Can a family apply together on one New Zealand Visitor Visa?", answer: "Yes, a partner and dependent children under 19 can generally be included in one family visitor application." },
    ],
  }),
  makeVisaCountry(21, {
    slug: "usa",
    country_name: "United States (USA)",
    region: "Other",
    flag_code: "US",
    overview:
      "Sri Lankan citizens travelling to the United States for tourism or business apply for a B1/B2 Visitor Visa (or F1 for study) by completing Form DS-160 online and attending an in-person consular interview at the U.S. Embassy in Colombo.",
    official_website_url: "https://lk.usembassy.gov/visas/",
    application_process: [
      { step: 1, title: "Form DS-160 Completion", description: "Carefully prepare and submit the official online DS-160 Nonimmigrant Visa Application." },
      { step: 2, title: "MRV Fee & Interview Scheduling", description: "Pay the official Machine Readable Visa (MRV) application fee and book your U.S. Embassy Colombo interview slot via the official appointment portal." },
      { step: 3, title: "Interview Preparation & Supporting File", description: "Organise concise supporting documents showing strong social, career, and financial ties to Sri Lanka." },
      { step: 4, title: "U.S. Embassy Colombo Interview", description: "Attend in-person consular interview; approved passports are returned via official courier/pickup." },
    ],
    document_checklist: [
      "Valid passport + previous passports",
      "DS-160 Confirmation Page with barcode & U.S.-format 2x2 inch photo",
      "Official Embassy Interview Appointment Confirmation & MRV fee receipt",
      "Employment letter / Business Registration, financial statements, tax & property records (carried for consular review if requested)",
      "Travel itinerary, conference/event registration, or family invitation details",
    ],
    government_fees_info:
      "Published U.S. Department of State MRV fee for B1/B2 visitor and F1 student visas is USD 185 (non-refundable; paid in LKR at Embassy consular exchange rate).",
    appointment_info:
      "In-person interview required at the U.S. Embassy in Colombo (Galle Road, Colombo 03). Wait times fluctuate — book early.",
    processing_time_info:
      "Decision is typically communicated immediately at the interview; passport delivery usually takes 3 to 7 working days unless administrative processing applies.",
    faqs: [
      { question: "Does elsewhere guarantee a U.S. visa outcome?", answer: "No agency can guarantee a U.S. visa. Consular officers decide solely based on U.S. immigration law during your interview; we ensure your DS-160 and supporting preparation are clear and accurate." },
    ],
  }),
  makeVisaCountry(22, {
    slug: "canada",
    country_name: "Canada",
    region: "Other",
    flag_code: "CA",
    overview:
      "Sri Lankan travellers applying for a Canada Temporary Resident Visa (Visitor Visa — tourism, family visit, or business) or Study Permit submit online through Immigration, Refugees and Citizenship Canada (IRCC) and provide biometrics at VFS Global Colombo (Canada's authorised visa application centre).",
    official_website_url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
    application_process: [
      { step: 1, title: "IRCC Portal Eligibility & Document Plan", description: "Prepare purpose-of-travel letter, financial history, family information (IMM 5645), and Sri Lanka ties." },
      { step: 2, title: "Online IRCC Submission", description: "Submit complete digital application and pay IRCC application + biometrics fees." },
      { step: 3, title: "Biometrics at VFS Global Colombo", description: "Attend VFS Global Colombo with your Biometric Instruction Letter (BIL)." },
      { step: 4, title: "Passport Request & Visa Stamping", description: "Upon IRCC approval, submit original passport via VFS Colombo for counterfoil stamping." },
    ],
    document_checklist: [
      "Valid passport + copies of prior visas (especially US/UK/Schengen/Australia)",
      "IRCC online forms & Family Information Form",
      "Purpose of Travel letter & detailed Canada itinerary",
      "6 months bank statements, fixed deposits, salary slips, employment/business & tax documents",
      "Invitation letter + Canadian host proof of status/funds (if visiting family/friends)",
    ],
    government_fees_info:
      "Published IRCC Visitor Visa fee is CAD 100 plus CAD 85 for biometrics (individual; family maximums apply), excluding VFS transmission fees.",
    appointment_info: "Biometrics appointment booked at VFS Global Colombo after receiving your IRCC Biometric Instruction Letter.",
    processing_time_info:
      "Processing times vary dynamically on the official IRCC portal (commonly 30 to 90+ days from Sri Lanka — apply well in advance).",
    faqs: [
      { question: "How long are Canada biometrics valid?", answer: "Biometrics given for a Canadian temporary resident visa are generally valid for 10 years." },
    ],
  }),
];
