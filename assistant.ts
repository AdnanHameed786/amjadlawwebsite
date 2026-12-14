// Ayesha — AI Executive Assistant at Amjad Law Association.
// Pure, dependency-free conversation engine (English + Urdu / Roman Urdu).

export type Lang = "en" | "ur";
export type Step = "idle" | "ask_name" | "ask_phone" | "ask_service" | "done";

export interface ChatState {
  step: Step;
  lang: Lang;
  name?: string;
  phone?: string;
  service?: string;
  turns: number;
}

export interface Bi {
  en: string;
  ur: string;
}

export interface LeadData {
  name: string;
  phone: string;
  service: string;
  language: Lang;
}

export interface AyeshaResult {
  text: string; // in the reply language
  textEn: string; // English equivalent (used for TTS fallback)
  lang: Lang;
  state: ChatState;
  lead?: LeadData;
}

export const initialState = (lang: Lang = "en"): ChatState => ({ step: "idle", lang, turns: 0 });

export const greeting = (lang: Lang): Bi & { text: string } => {
  const g: Bi = {
    en: "Assalam-o-Alaikum! I'm Ayesha, the AI Executive Assistant at Amjad Law Association. If Mr. Muhammad Adnan Hameed is busy on a call or offline on WhatsApp, I'll take care of you right away. I can help with FBR taxation, company registration, study abroad and visas, Hajj and Umrah, website development and Facebook ads. How may I help you today?",
    ur: "السلام علیکم! میں عائشہ ہوں، امجد لا ایسوسی ایشن کی اے آئی ایگزیکٹو اسسٹنٹ۔ اگر محمد عدنان حمید صاحب کال پر مصروف ہوں یا واٹس ایپ پر دستیاب نہ ہوں تو میں آپ کی مدد کے لیے حاضر ہوں۔ میں ایف بی آر ٹیکس، کمپنی رجسٹریشن، سٹڈی ابروڈ اور ویزا، حج و عمرہ، ویب سائٹ ڈیولپمنٹ اور فیس بک ایڈز میں رہنمائی کر سکتی ہوں۔ بتائیے، میں آپ کی کیا مدد کر سکتی ہوں؟",
  };
  return { ...g, text: g[lang] };
};

/* ------------------------------ helpers ------------------------------ */

const URDU_SCRIPT = /[\u0600-\u06FF]/;
const ROMAN_URDU =
  /\b(aap|ap|aapka|aapki|mujhe|mujhay|mjhe|mera|meri|mere|hai|hain|hun|hoon|kya|kaise|kese|kaisay|karna|karni|karwana|karwani|krna|krwana|chahiye|chahiyay|chahie|kitna|kitne|kitni|nahi|nahin|shukriya|assalam|salam|walaikum|bhai|janab|rabta|batain|bataein|btao|batao|zaroorat|zarurat|paisay|kharcha|kab|kahan|kidhar|madad|mujhey)\b/i;

const toLatinDigits = (s: string) =>
  s
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));

export function detectLang(text: string, fallback: Lang): Lang {
  if (URDU_SCRIPT.test(text)) return "ur";
  if (ROMAN_URDU.test(text)) return "ur";
  if (/[a-z]{3,}/i.test(text) && text.trim().split(/\s+/).length >= 2) return "en";
  return fallback;
}

export function extractPhone(text: string): string | null {
  const t = toLatinDigits(text);
  const digits = t.replace(/[^\d+]/g, "");
  const m = digits.match(/(?:\+?92|0)?3\d{9}/) || digits.match(/\+?\d{10,14}/);
  if (!m) return null;
  let n = m[0].replace(/^\+/, "");
  if (/^3\d{9}$/.test(n)) n = "0" + n;
  if (/^92(3\d{9})$/.test(n)) n = "0" + n.slice(2);
  if (n.length < 10 || n.length > 14) return null;
  return n;
}

export function extractName(text: string): string | null {
  let t = text.trim();
  if (/\d/.test(toLatinDigits(t))) return null;
  t = t
    .replace(/^(my name is|my name's|name is|i am|i'm|im|this is|it's|its|name)\b[:\s-]*/i, "")
    .replace(/^(mera naam|mera nam|mera name|main|mai|meray naam|naam)\b[:\s-]*/i, "")
    .replace(/^(میرا نام|میں|نام)\s*/u, "")
    .replace(/\s*(hai|hoon|hun|ہے|ہوں)\s*[.!۔]*$/i, "")
    .replace(/[.,!?۔]+$/g, "")
    .trim();
  if (t.length < 2 || t.length > 50) return null;
  if (t.split(/\s+/).length > 5) return null;
  if (!/^[\p{L}\s.'-]+$/u.test(t)) return null;
  return t.replace(/\b([a-z])([a-z]*)/g, (_, a: string, b: string) => a.toUpperCase() + b);
}

/* ------------------------------- topics ------------------------------- */

interface Topic {
  id: string;
  label: string;
  keys: RegExp;
  answer: Bi;
}

const TOPICS: Topic[] = [
  {
    id: "ntn",
    label: "NTN / STRN Registration",
    keys: /\b(ntn|strn|sales tax registration|tax registration|register.*(tax|ntn)|national tax)\b|این ٹی این|ایس ٹی آر این|ٹیکس رجسٹریشن|سیلز ٹیکس رجسٹریشن/i,
    answer: {
      en: "We handle NTN and Sales Tax (STRN) registration with FBR for individuals, sole proprietors, partnerships and companies. We prepare your documents, complete the IRIS profile and follow the application until it is approved.",
      ur: "ہم ایف بی آر کے ساتھ افراد، پروپرائیٹرشپ، پارٹنرشپ اور کمپنیوں کی این ٹی این اور سیلز ٹیکس (ایس ٹی آر این) رجسٹریشن مکمل کرتے ہیں۔ دستاویزات کی تیاری، آئرس پروفائل اور منظوری تک پیروی ہماری ذمہ داری ہے۔",
    },
  },
  {
    id: "returns",
    label: "Income Tax / Sales Tax Return Filing",
    keys: /\b(return|returns|filing|file my|e-filing|tax return|ریٹرن|گوشوارے)\b|ریٹرن|گوشوارہ/i,
    answer: {
      en: "We file annual income tax returns and monthly sales tax returns accurately and on time, and we also assist with FBR notices. Salaried persons, business owners and companies are all covered.",
      ur: "ہم سالانہ انکم ٹیکس ریٹرن اور ماہانہ سیلز ٹیکس ریٹرن درست اور بروقت فائل کرتے ہیں، اور ایف بی آر نوٹسز میں بھی معاونت فراہم کرتے ہیں۔ تنخواہ دار، کاروباری افراد اور کمپنیاں سب کے لیے سہولت موجود ہے۔",
    },
  },
  {
    id: "atl",
    label: "ATL / Filer Status & Wealth Statement",
    keys: /\b(atl|filer|non-filer|nonfiler|non filer|active taxpayer|wealth|wealth statement)\b|فائلر|نان فائلر|ویلتھ|اے ٹی ایل/i,
    answer: {
      en: "We can get you onto the Active Taxpayer List as a filer and prepare your wealth statement and reconciliation. Filer status lowers withholding taxes on banking, vehicles and property transactions.",
      ur: "ہم آپ کو ایکٹو ٹیکس پیئر لسٹ میں بطور فائلر شامل کروانے اور ویلتھ اسٹیٹمنٹ و ریکنسیلی ایشن تیار کرنے میں مدد دیتے ہیں۔ فائلر بننے سے بینکنگ، گاڑی اور جائیداد کی خرید و فروخت پر ودہولڈنگ ٹیکس کم ہوتا ہے۔",
    },
  },
  {
    id: "trademark",
    label: "Trademark & Copyright Registration",
    keys: /\b(trademark|trade mark|copyright|brand name|logo registration)\b|ٹریڈ مارک|کاپی رائٹ/i,
    answer: {
      en: "We register trademarks and copyrights to protect your brand name, logo and creative work. We start with an availability search, then file and follow up on your application.",
      ur: "ہم آپ کے برانڈ نام، لوگو اور تخلیقی کام کے تحفظ کے لیے ٹریڈ مارک اور کاپی رائٹ رجسٹریشن کرتے ہیں۔ پہلے نام کی دستیابی چیک کی جاتی ہے، پھر درخواست جمع اور اس کی پیروی کی جاتی ہے۔",
    },
  },
  {
    id: "chamber",
    label: "Faisalabad Chamber of Commerce Membership",
    keys: /\b(chamber|chamber of commerce|fcci)\b|چیمبر/i,
    answer: {
      en: "We prepare and submit your Faisalabad Chamber of Commerce membership file, including document checks and renewals. Membership adds credibility and networking for your business.",
      ur: "ہم فیصل آباد چیمبر آف کامرس کی ممبرشپ فائل تیار کر کے جمع کرواتے ہیں، دستاویزات کی جانچ اور تجدید میں بھی مدد دیتے ہیں۔ ممبرشپ آپ کے کاروبار کو اعتبار اور نیٹ ورکنگ فراہم کرتی ہے۔",
    },
  },
  {
    id: "company",
    label: "Company / Business Registration",
    keys: /\b(company|secp|incorporat\w*|partnership|partnership deed|firm|business registration|register my business|new business|naya business)\b|کمپنی|پارٹنرشپ|بزنس رجسٹریشن|کاروبار.*رجسٹر/i,
    answer: {
      en: "We guide you through corporate registration — sole proprietorship, partnership deed and private company set-up — along with NTN, sales tax and chamber membership, so your business starts fully compliant.",
      ur: "ہم کارپوریٹ رجسٹریشن میں مکمل رہنمائی کرتے ہیں — سول پروپرائیٹرشپ، پارٹنرشپ ڈیڈ اور پرائیویٹ کمپنی کی تشکیل — اور ساتھ این ٹی این، سیلز ٹیکس اور چیمبر ممبرشپ بھی تاکہ آپ کا کاروبار شروع سے مکمل قانونی ہو۔",
    },
  },
  {
    id: "tax",
    label: "FBR Tax Consultation",
    keys: /\b(tax|taxes|fbr|iris|income|taxation|notice|audit)\b|ٹیکس|ایف بی آر|نوٹس/i,
    answer: {
      en: "For FBR taxation we offer NTN and sales tax registration, annual and monthly return filing, filer status, wealth statements and notice handling. Tell me what you need and I'll note it for Mr. Adnan Hameed.",
      ur: "ایف بی آر ٹیکسیشن میں ہم این ٹی این اور سیلز ٹیکس رجسٹریشن، سالانہ و ماہانہ ریٹرن، فائلر اسٹیٹس، ویلتھ اسٹیٹمنٹ اور نوٹسز کی معاونت فراہم کرتے ہیں۔ بتائیے آپ کو کیا چاہیے، میں عدنان صاحب کے لیے نوٹ کر لیتی ہوں۔",
    },
  },
  {
    id: "study",
    label: "Study Abroad & University Admissions",
    keys: /\b(study|studies|student|university|universities|admission|admissions|abroad|ielts|scholarship|college|masters|bachelor)\b|سٹڈی|اسٹڈی|یونیورسٹی|داخلہ|بیرون ملک|باہر ملک/i,
    answer: {
      en: "Our study abroad team evaluates your profile for free, shortlists suitable countries and universities, handles applications and prepares a visa-ready file. Popular destinations include the UK, Canada, Australia and the USA.",
      ur: "ہماری سٹڈی ابروڈ ٹیم آپ کا پروفائل مفت جانچتی ہے، مناسب ممالک اور یونیورسٹیز منتخب کرتی ہے، داخلے کی درخواستیں دیتی ہے اور ویزا کے لیے مکمل فائل تیار کرتی ہے۔ برطانیہ، کینیڈا، آسٹریلیا اور امریکا مقبول منزلیں ہیں۔",
    },
  },
  {
    id: "visa",
    label: "International Visa Processing",
    keys: /\b(visa|visit visa|tourist|immigration|passport|work permit)\b|ویزا|پاسپورٹ/i,
    answer: {
      en: "We do visa consultancy and complete file processing for visit, tourist, business and study visas. We check eligibility, review every document and guide you before submission.",
      ur: "ہم وزٹ، ٹورسٹ، بزنس اور سٹڈی ویزا کی مشاورت اور مکمل فائل پروسیسنگ کرتے ہیں۔ اہلیت اور ہر دستاویز کی جانچ کے بعد درخواست جمع کروانے سے پہلے مکمل رہنمائی دی جاتی ہے۔",
    },
  },
  {
    id: "ticket",
    label: "Air Ticketing",
    keys: /\b(ticket|tickets|ticketing|flight|flights|airline|air ticket)\b|ٹکٹ|فلائٹ/i,
    answer: {
      en: "We book domestic and international air tickets at competitive fares, and also help with date changes and group or family bookings.",
      ur: "ہم ملکی اور بین الاقوامی ہوائی ٹکٹ مناسب نرخوں پر بُک کرتے ہیں، اور تاریخ کی تبدیلی اور فیملی یا گروپ بکنگ میں بھی مدد دیتے ہیں۔",
    },
  },
  {
    id: "hajj",
    label: "Hajj & Umrah Packages",
    keys: /\b(hajj|haj|umrah|umra|pilgrimage|makkah|mecca|madinah|medina)\b|حج|عمرہ|مکہ|مدینہ/i,
    answer: {
      en: "We offer Hajj and Umrah packages from Faisalabad including visa, flights, Makkah and Madinah hotels and transport. Packages and dates change by season, so Mr. Adnan Hameed will confirm the latest options and rates for you.",
      ur: "ہم فیصل آباد سے حج اور عمرہ پیکجز فراہم کرتے ہیں جن میں ویزا، فلائٹس، مکہ و مدینہ کے ہوٹل اور ٹرانسپورٹ شامل ہیں۔ پیکجز اور تاریخیں موسم کے مطابق بدلتی ہیں، اس لیے تازہ ترین آپشنز اور ریٹ عدنان صاحب خود کنفرم کریں گے۔",
    },
  },
  {
    id: "ads",
    label: "Facebook & Instagram Ads Management",
    keys: /\b(facebook|instagram|meta ads|fb ads|ads|advertis\w*|paid ads|lead generation|boost)\b|فیس بک|انسٹاگرام|ایڈز|اشتہار/i,
    answer: {
      en: "Our Meta-certified approach to Facebook and Instagram ads covers audience strategy, creatives, pixel set-up, lead-generation or sales campaigns, and weekly optimisation and reporting.",
      ur: "ہم فیس بک اور انسٹاگرام ایڈز میں آڈیئنس اسٹریٹجی، کری ایٹوز، پکسل سیٹ اپ، لیڈ جنریشن یا سیلز مہمات اور ہفتہ وار آپٹیمائزیشن و رپورٹنگ فراہم کرتے ہیں۔",
    },
  },
  {
    id: "ecommerce",
    label: "E-Commerce Store Setup & Management",
    keys: /\b(ecommerce|e-commerce|online store|online shop|shopify|daraz|woocommerce|store setup)\b|آن لائن اسٹور|ای کامرس/i,
    answer: {
      en: "We set up and manage complete e-commerce stores — products, payments, courier integration and daily order management — so you can sell online with confidence.",
      ur: "ہم مکمل ای کامرس اسٹور سیٹ اپ اور مینجمنٹ کرتے ہیں — پروڈکٹس، پیمنٹ، کوریئر انٹیگریشن اور روزانہ آرڈرز کا انتظام — تاکہ آپ اعتماد سے آن لائن فروخت کر سکیں۔",
    },
  },
  {
    id: "website",
    label: "Website Development",
    keys: /\b(website|web site|web development|web design|web developer|landing page)\b|ویب سائٹ|ویب ڈیزائن/i,
    answer: {
      en: "We build fast, mobile-first custom business and e-commerce websites with WhatsApp and lead-form integration and an SEO-ready structure.",
      ur: "ہم تیز رفتار، موبائل فرینڈلی کسٹم بزنس اور ای کامرس ویب سائٹس بناتے ہیں جن میں واٹس ایپ اور لیڈ فارم انٹیگریشن اور ایس ای او کے لیے موزوں ڈھانچہ شامل ہوتا ہے۔",
    },
  },
  {
    id: "seo",
    label: "Social Media Branding & SEO",
    keys: /\b(seo|social media|branding|google ranking|content marketing|digital marketing)\b|سوشل میڈیا|برانڈنگ/i,
    answer: {
      en: "We grow your brand with social media branding, content planning and on-page SEO so customers can find you on Google and trust you on social media.",
      ur: "ہم سوشل میڈیا برانڈنگ، کنٹینٹ پلاننگ اور آن پیج ایس ای او کے ذریعے آپ کا برانڈ بڑھاتے ہیں تاکہ گاہک آپ کو گوگل پر تلاش کر سکیں اور سوشل میڈیا پر آپ پر اعتماد کریں۔",
    },
  },
];

const PRICE = /\b(price|prices|fee|fees|cost|charges|charge|rate|rates|kitna|kitne|kitni|qeemat|kharcha|paisay|package price)\b|فیس|قیمت|کتنے|کتنا|خرچ|چارجز/i;
const CONTACT = /\b(address|location|where|office|timing|timings|hours|open|phone|number|contact|map|kahan|kidhar)\b|پتہ|دفتر|کہاں|ٹائم|وقت|نمبر/i;
const HUMAN = /\b(adnan|human|owner|real person|speak to|talk to|call me|callback|call back|rabta|contact me|connect me)\b|عدنان|انسان|بات کرنا|کال بیک|رابطہ/i;
const GREET = /^(hi|hello|hey|salam|assalam\w*|aoa|good (morning|afternoon|evening)|السلام علیکم|سلام|ہیلو)\b/i;
const THANKS = /\b(thanks|thank you|thx|shukriya|jazak\w*)\b|شکریہ|جزاک/i;
const BYE = /\b(bye|goodbye|allah hafiz|khuda hafiz|that'?s all|no thanks)\b|اللہ حافظ|خدا حافظ/i;
const YES = /^(yes|yeah|yep|sure|ok|okay|please|haan|han|ji|ji haan|jee|theek hai|ٹھیک ہے|جی|ہاں|جی ہاں)\b/i;

function matchTopic(text: string): Topic | null {
  for (const t of TOPICS) if (t.keys.test(text)) return t;
  return null;
}

/* ------------------------------ responses ------------------------------ */

const ASK_NAME: Bi = {
  en: "May I have your name, please? I'll pass your details to Mr. Adnan Hameed so he can contact you.",
  ur: "برائے مہربانی اپنا نام بتا دیں؟ میں آپ کی تفصیل عدنان صاحب تک پہنچا دوں گی تاکہ وہ آپ سے رابطہ کریں۔",
};
const askPhone = (name: string): Bi => ({
  en: `Thank you, ${name}. What is the best phone or WhatsApp number to reach you on?`,
  ur: `شکریہ ${name}۔ آپ سے رابطہ کرنے کے لیے بہترین فون یا واٹس ایپ نمبر کون سا ہے؟`,
});
const BAD_PHONE: Bi = {
  en: "I couldn't read a valid phone number. Please say or type it like 0306 6709419.",
  ur: "مجھے درست فون نمبر سمجھ نہیں آیا۔ براہ کرم اسے اس طرح بتائیں: 0306 6709419۔",
};
const BAD_NAME: Bi = {
  en: "Sorry, I didn't catch your name. Could you please tell me just your name?",
  ur: "معذرت، مجھے آپ کا نام سمجھ نہیں آیا۔ کیا آپ صرف اپنا نام بتا سکتے ہیں؟",
};
const ASK_SERVICE: Bi = {
  en: "Which service do you need? For example: tax return, NTN registration, study visa, Umrah, website or Facebook ads.",
  ur: "آپ کو کون سی سروس درکار ہے؟ مثلاً: ٹیکس ریٹرن، این ٹی این رجسٹریشن، سٹڈی ویزا، عمرہ، ویب سائٹ یا فیس بک ایڈز۔",
};
const MENU: Bi = {
  en: "I can help with FBR taxation, corporate registration, study abroad and visas, Hajj and Umrah, website development and Facebook ads. Which one are you interested in?",
  ur: "میں ایف بی آر ٹیکسیشن، کارپوریٹ رجسٹریشن، سٹڈی ابروڈ و ویزا، حج و عمرہ، ویب سائٹ ڈیولپمنٹ اور فیس بک ایڈز میں مدد کر سکتی ہوں۔ آپ کس میں دلچسپی رکھتے ہیں؟",
};
const OFFER_DETAILS: Bi = {
  en: "Would you like me to take your details so Mr. Adnan Hameed can call you back?",
  ur: "کیا آپ چاہیں گے کہ میں آپ کی تفصیل نوٹ کر لوں تاکہ عدنان صاحب آپ کو کال کریں؟",
};
const PRICE_ANSWER: Bi = {
  en: "Fees depend on your exact case and the documents involved, so I don't want to quote a wrong figure. Mr. Adnan Hameed will give you a clear, transparent quote.",
  ur: "فیس آپ کے کیس اور دستاویزات پر منحصر ہوتی ہے، اس لیے میں غلط رقم نہیں بتانا چاہتی۔ عدنان صاحب آپ کو واضح اور شفاف کوٹیشن دیں گے۔",
};
const CONTACT_ANSWER: Bi = {
  en: "Our office is at Liaqat Road, Zila Kachehri, Gate number 6, Anderoon, Chamber number 52, Faisalabad. You can call or WhatsApp 0306 6709419. I'm available 24/7 here on the website.",
  ur: "ہمارا دفتر لیاقت روڈ، ضلع کچہری، گیٹ نمبر 6، اندرون، چیمبر نمبر 52، فیصل آباد میں ہے۔ آپ 0306 6709419 پر کال یا واٹس ایپ کر سکتے ہیں۔ میں ویب سائٹ پر چوبیس گھنٹے حاضر ہوں۔",
};
const HUMAN_ANSWER: Bi = {
  en: "Mr. Adnan Hameed may be on a call or away from WhatsApp right now, but I'll make sure your request reaches him with all the details.",
  ur: "ہو سکتا ہے عدنان صاحب اس وقت کال پر ہوں یا واٹس ایپ پر دستیاب نہ ہوں، لیکن میں آپ کی درخواست مکمل تفصیل کے ساتھ ان تک ضرور پہنچاؤں گی۔",
};
const THANKS_ANSWER: Bi = {
  en: "You're most welcome! Is there anything else I can help you with?",
  ur: "آپ کا بہت شکریہ! کیا میں آپ کی کسی اور معاملے میں مدد کر سکتی ہوں؟",
};
const BYE_ANSWER: Bi = {
  en: "Thank you for contacting Amjad Law Association. Allah Hafiz, and have a wonderful day!",
  ur: "امجد لا ایسوسی ایشن سے رابطہ کرنے کا شکریہ۔ اللہ حافظ، آپ کا دن بہت اچھا گزرے!",
};
const doneMsg = (name: string, phone: string, service: string): Bi => ({
  en: `Thank you, ${name}! I've noted your request for "${service}" with number ${phone}. I'm forwarding this summary to Mr. Muhammad Adnan Hameed on WhatsApp now, and he will contact you shortly. Is there anything else I can help with?`,
  ur: `شکریہ ${name}! میں نے آپ کی "${service}" کی درخواست اور نمبر ${phone} نوٹ کر لیا ہے۔ میں یہ خلاصہ ابھی محمد عدنان حمید صاحب کو واٹس ایپ پر بھیج رہی ہوں، وہ جلد آپ سے رابطہ کریں گے۔ کیا میں کسی اور چیز میں مدد کر سکتی ہوں؟`,
});

/* -------------------------------- engine -------------------------------- */

export function respond(
  input: string,
  prev: ChatState,
  opts: { lockLang?: Lang } = {},
): AyeshaResult {
  const text = input.trim().slice(0, 600);
  const lang = opts.lockLang ?? detectLang(text, prev.lang);
  const state: ChatState = { ...prev, lang, turns: prev.turns + 1 };

  const out = (b: Bi, lead?: LeadData): AyeshaResult => ({
    text: b[lang],
    textEn: b.en,
    lang,
    state,
    lead,
  });
  const join = (...parts: Bi[]): Bi => ({
    en: parts.map((p) => p.en).join(" "),
    ur: parts.map((p) => p.ur).join(" "),
  });

  const topic = matchTopic(text);

  const complete = (): AyeshaResult => {
    state.step = "done";
    const lead: LeadData = {
      name: state.name!,
      phone: state.phone!,
      service: state.service!,
      language: lang,
    };
    return out(doneMsg(lead.name, lead.phone, lead.service), lead);
  };

  /* ---- lead collection flow ---- */
  if (state.step === "ask_name") {
    const phoneInText = extractPhone(text);
    const name = extractName(text);
    const asksQuestion = !!topic || PRICE.test(text) || CONTACT.test(text) || /\?|؟/.test(text);
    if (asksQuestion && !(name && !topic && !/\?|؟/.test(text))) {
      if (topic && !state.service) state.service = topic.label;
      const ans = topic ? topic.answer : PRICE.test(text) ? PRICE_ANSWER : CONTACT_ANSWER;
      return out(join(ans, ASK_NAME));
    }
    if (name) {
      state.name = name;
      if (phoneInText) {
        state.phone = phoneInText;
        if (state.service) return complete();
        state.step = "ask_service";
        return out(ASK_SERVICE);
      }
      state.step = "ask_phone";
      return out(askPhone(name));
    }
    return out(BAD_NAME);
  }

  if (state.step === "ask_phone") {
    const phone = extractPhone(text);
    if (phone) {
      state.phone = phone;
      if (state.service) return complete();
      state.step = "ask_service";
      return out(ASK_SERVICE);
    }
    if (topic) {
      if (!state.service) state.service = topic.label;
      return out(join(topic.answer, BAD_PHONE));
    }
    return out(BAD_PHONE);
  }

  if (state.step === "ask_service") {
    const service = topic ? topic.label : text.length >= 3 ? text.slice(0, 120) : null;
    if (service) {
      state.service = service;
      return complete();
    }
    return out(ASK_SERVICE);
  }

  /* ---- free conversation ---- */
  if (BYE.test(text) && !topic) return out(BYE_ANSWER);

  if (topic) {
    state.service = topic.label;
    if (state.step === "done") {
      // already captured a lead; let them add another request
      return out(join(topic.answer, { en: "Shall I note this as an additional request for Mr. Adnan Hameed?", ur: "کیا میں اسے عدنان صاحب کے لیے ایک اضافی درخواست کے طور پر نوٹ کر لوں؟" }));
    }
    state.step = "ask_name";
    return out(join(topic.answer, ASK_NAME));
  }

  if (PRICE.test(text)) {
    state.step = "ask_name";
    return out(join(PRICE_ANSWER, ASK_NAME));
  }

  if (HUMAN.test(text)) {
    state.step = "ask_name";
    return out(join(HUMAN_ANSWER, ASK_NAME));
  }

  if (CONTACT.test(text)) return out(join(CONTACT_ANSWER, OFFER_DETAILS));

  if (state.step === "done" && YES.test(text)) {
    state.step = "ask_name";
    state.name = undefined;
    state.phone = undefined;
    return out(ASK_NAME);
  }

  if (YES.test(text) && prev.turns > 0) {
    state.step = "ask_name";
    return out(ASK_NAME);
  }

  if (THANKS.test(text)) return out(THANKS_ANSWER);

  if (GREET.test(text)) {
    const g = greeting(lang);
    return out({ en: g.en, ur: g.ur });
  }

  return out(prev.turns >= 2 ? join(MENU, OFFER_DETAILS) : MENU);
}

export function buildLeadSummary(
  lead: { name: string; phone: string; service: string; language?: string },
  channel: "chat" | "voice" | "form" | "order",
  extra?: string,
) {
  const via =
    channel === "voice"
      ? "Ayesha AI Voice Assistant"
      : channel === "chat"
        ? "Ayesha AI Live Chat"
        : channel === "order"
          ? "Website Service Order"
          : "Website Callback Form";
  return [
    `*New Client Lead — Amjad Law Association*`,
    `Via: ${via}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Service: ${lead.service}`,
    lead.language ? `Language: ${lead.language === "ur" ? "Urdu" : "English"}` : "",
    extra ? `Notes: ${extra}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
