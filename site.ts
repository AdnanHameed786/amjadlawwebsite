export const FIRM = "Amjad Law Association";
export const CONSULTANT = "Muhammad Adnan Hameed";
export const CONSULTANT_TITLE = "Tax & Corporate Advisor";
export const PHONE_DISPLAY = "0306-6709419";
export const PHONE_INTL = "+92 306-6709419";
export const WA_NUMBER = "923066709419";
export const ADDRESS =
  "Liaqat Road, Zila Kachehri, Gate # 6, Anderoon, Chamber # 52, Faisalabad, Pakistan";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Update these with the firm's real profile URLs.
export const SOCIALS = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
];

export type CategoryId = "tax" | "travel" | "digital";

export const categories: {
  id: CategoryId;
  letter: string;
  name: string;
  short: string;
  blurb: string;
}[] = [
  {
    id: "tax",
    letter: "A",
    name: "Taxation & Corporate Legal Services",
    short: "Taxation & Corporate",
    blurb: "FBR registrations, returns, filer status, trademarks and chamber membership.",
  },
  {
    id: "travel",
    letter: "B",
    name: "Global Travel, Visa & Religious Tourism",
    short: "Travel, Visa & Umrah",
    blurb: "Study abroad, visas, air tickets, Hajj & Umrah packages.",
  },
  {
    id: "digital",
    letter: "C",
    name: "Digital Marketing & E-Commerce Solutions",
    short: "Digital & E-Commerce",
    blurb: "Meta ads, online stores, websites, branding and SEO growth.",
  },
];

export interface Service {
  id: string;
  category: CategoryId;
  title: string;
  desc: string;
  points: string[];
  keywords: string[];
  icon: string;
  badge?: string;
}

export const services: Service[] = [
  {
    id: "ntn-strn",
    category: "tax",
    title: "Income Tax & Sales Tax Registration (NTN / STRN)",
    desc: "Get registered with FBR the right way — individuals, AOPs, sole proprietors and companies.",
    points: ["NTN for individuals & businesses", "STRN / Sales Tax registration", "IRIS profile set-up & guidance"],
    keywords: ["ntn", "strn", "registration", "sales tax", "income tax", "fbr", "iris"],
    icon: "filetext",
    badge: "Most Requested",
  },
  {
    id: "returns",
    category: "tax",
    title: "Annual Income Tax & Sales Tax Return Filing",
    desc: "Accurate, on-time return filing with full FBR compliance so you avoid notices and penalties.",
    points: ["Salaried, business & AOP returns", "Monthly sales tax returns", "Notice & compliance support"],
    keywords: ["return", "income tax return", "sales tax return", "filing", "tax return", "fbr"],
    icon: "receipt",
    badge: "Popular",
  },
  {
    id: "atl",
    category: "tax",
    title: "Active Taxpayer List (ATL / Filer) Services & Wealth Statements",
    desc: "Become and stay an active filer. Prepare wealth statements and reconciliations professionally.",
    points: ["ATL / Filer status activation", "Wealth statement & reconciliation", "Benefits on banking & property"],
    keywords: ["atl", "filer", "active taxpayer", "non filer", "wealth statement", "wealth"],
    icon: "badgecheck",
  },
  {
    id: "trademark",
    category: "tax",
    title: "Copyright & Trademark Registration",
    desc: "Protect your brand name, logo and creative work with proper legal registration.",
    points: ["Trademark search & filing", "Copyright registration", "Brand protection advice"],
    keywords: ["trademark", "copyright", "brand", "logo", "ip"],
    icon: "stamp",
  },
  {
    id: "chamber",
    category: "tax",
    title: "Faisalabad Chamber of Commerce Membership Registration",
    desc: "Join the Faisalabad Chamber of Commerce and unlock business credibility and networking.",
    points: ["Membership file preparation", "Document checklist & submission", "Renewal assistance"],
    keywords: ["chamber", "commerce", "membership", "fcci", "faisalabad"],
    icon: "building",
  },
  {
    id: "study",
    category: "travel",
    title: "Study Abroad Consultancy & University Admissions",
    desc: "Country, university and course guidance with end-to-end admission file support.",
    points: ["Free profile evaluation", "University shortlisting & applications", "Visa-ready documentation"],
    keywords: ["study", "study visa", "university", "admission", "abroad", "student", "ielts"],
    icon: "graduation",
    badge: "Free Consultation",
  },
  {
    id: "visa",
    category: "travel",
    title: "International Visa Consultancy & File Processing",
    desc: "Visit, tourist, business and study visa file preparation with careful document review.",
    points: ["Eligibility & document check", "Application & file processing", "Interview preparation tips"],
    keywords: ["visa", "visit visa", "tourist", "business visa", "immigration", "file"],
    icon: "globe",
  },
  {
    id: "tickets",
    category: "travel",
    title: "Domestic & International Air Ticketing",
    desc: "Competitive fares and hassle-free bookings on major airlines, domestic and worldwide.",
    points: ["Best-fare search", "Date changes & re-issuance", "Group & family bookings"],
    keywords: ["ticket", "air ticket", "flight", "airline", "booking"],
    icon: "plane",
  },
  {
    id: "hajj-umrah",
    category: "travel",
    title: "Hajj & Umrah Packages & Services",
    desc: "Complete Hajj and Umrah packages from Faisalabad — visa, flights, hotels and transport.",
    points: ["Visa, flights & hotels", "Makkah & Madinah transport", "Group & sharing-basis options"],
    keywords: ["hajj", "umrah", "pilgrimage", "makkah", "madinah", "package"],
    icon: "moon",
    badge: "Seasonal Packages",
  },
  {
    id: "meta-ads",
    category: "digital",
    title: "Facebook & Instagram Paid Ads Campaign Management",
    desc: "Lead-generation and sales campaigns built, tracked and optimised by a Meta Ads strategist.",
    points: ["Audience & offer strategy", "Creative, copy & pixel set-up", "Weekly reporting & optimisation"],
    keywords: ["facebook ads", "instagram ads", "meta ads", "ads", "paid ads", "lead generation", "marketing"],
    icon: "megaphone",
    badge: "High ROI",
  },
  {
    id: "ecommerce",
    category: "digital",
    title: "Complete E-Commerce Store Setup & Management",
    desc: "Launch and run an online store: products, payments, delivery and daily operations.",
    points: ["Store set-up & product upload", "Payment & courier integration", "Order & catalogue management"],
    keywords: ["ecommerce", "e-commerce", "online store", "shopify", "store", "daraz"],
    icon: "cart",
  },
  {
    id: "website",
    category: "digital",
    title: "Custom Business & E-Commerce Website Development",
    desc: "Fast, mobile-first websites that look professional and convert visitors into customers.",
    points: ["Custom design & development", "WhatsApp & lead-form integration", "Speed, SEO-ready structure"],
    keywords: ["website", "web development", "web design", "developer", "website development"],
    icon: "code",
  },
  {
    id: "seo",
    category: "digital",
    title: "Social Media Branding & SEO Growth",
    desc: "Build a consistent brand and rank higher on Google with content and search optimisation.",
    points: ["Profile & brand identity", "Content calendar & posting", "On-page SEO & Google presence"],
    keywords: ["seo", "social media", "branding", "google", "content", "growth"],
    icon: "trending",
  },
];

export interface Photo {
  id: number;
  src: string;
  ratio: number; // width / height
  title: string;
  caption: string;
  tag: "Branding" | "Taxation" | "Travel" | "Awareness";
}

/**
 * Photo files live in /public/images/photo-N.jpg
 *  photo-1  → Solo office portrait with law books (hero + about)
 *  photo-2  → Certificate / award photo (credentials section)
 *  photo-3…9 → Professional moments & media gallery
 */
export const heroPhoto: Photo = {
  id: 1,
  src: "/images/photo-1.jpg",
  ratio: 1086 / 1448,
  title: "Muhammad Adnan Hameed",
  caption: "Tax & Corporate Advisor",
  tag: "Branding",
};

export const certPhoto: Photo = {
  id: 2,
  src: "/images/photo-2.jpg",
  ratio: 1402 / 1122,
  title: "Certificates & Recognition",
  caption: "Office of Muhammad Adnan Hameed",
  tag: "Branding",
};

export const galleryPhotos: Photo[] = [
  {
    id: 3,
    src: "/images/photo-3.jpg",
    ratio: 896 / 1200,
    title: "Amjad Law Association & Travel Agency",
    caption: "Our complete service line-up — tax, sales tax, filer, study abroad, visas & Hajj/Umrah.",
    tag: "Branding",
  },
  {
    id: 4,
    src: "/images/photo-4.jpg",
    ratio: 1024 / 600,
    title: "Official Business Card",
    caption: "Tax Bar Association member • Tax Consultant & Advisor • Chamber # 52, Zila Kachehri.",
    tag: "Branding",
  },
  {
    id: 5,
    src: "/images/photo-5.jpg",
    ratio: 768 / 1376,
    title: "Study Abroad — Free Consultation",
    caption: "Urdu guidance for university admissions and visa processing.",
    tag: "Travel",
  },
  {
    id: 6,
    src: "/images/photo-6.jpg",
    ratio: 1,
    title: "Sales Tax Registration Drive",
    caption: "New business? We handle the full FBR registration process for you.",
    tag: "Taxation",
  },
  {
    id: 7,
    src: "/images/photo-7.jpg",
    ratio: 1599 / 910,
    title: "One-Stop Tax & Travel Solutions",
    caption: "Income tax, sales tax, filer services, trademark, chamber, visas and more.",
    tag: "Taxation",
  },
  {
    id: 8,
    src: "/images/photo-8.jpg",
    ratio: 1024 / 1536,
    title: "Special Umrah Packages from Faisalabad",
    caption: "Flight, visa, hotels and transport — packages on sharing basis.",
    tag: "Travel",
  },
  {
    id: 9,
    src: "/images/photo-9.jpg",
    ratio: 1024 / 1536,
    title: "Business Financing Awareness (Urdu)",
    caption: "Guidance poster for entrepreneurs, shared by Amjad Law Association.",
    tag: "Awareness",
  },
];
