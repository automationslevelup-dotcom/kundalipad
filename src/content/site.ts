export type Lang = "en" | "hi";
export type L = Record<Lang, string>;

export const SITE = {
  name: "KundaliPad",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL || "",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
  description: "Practice and prescription software for Vedic astrologers in India: Kundali, dasha, dosha, yog, upay and ratna prescriptions, PDF and client history.",
};

export const hero = {
  eyebrow: { en: "For Vedic astrologers in India", hi: "भारत के वैदिक ज्योतिषियों के लिए" },
  title: { en: "From birth details to a printed prescription, on one pad", hi: "जन्म विवरण से छपे हुए पर्चे तक, एक ही पैड पर" },
  body: {
    en: "Enter birth details, read the Kundali with dasha, dosha and yog, pick upay and ratna, then print or share a PDF. The client's history stays saved.",
    hi: "जन्म विवरण भरें, दशा, दोष और योग के साथ कुंडली देखें, उपाय और रत्न चुनें, फिर PDF प्रिंट या शेयर करें। ग्राहक का इतिहास सुरक्षित सेव रहता है।",
  },
  demo: { en: "Try the demo", hi: "डेमो आज़माएँ" },
  how: { en: "See how it works", hi: "देखें कैसे काम करता है" },
} satisfies Record<string, L>;

export const replaces = ["Handwritten prescriptions", "Paper registers", "Re-typing birth details", "WhatsApp chaos", "Excel sheets"];

export const steps = [
  { title: "Enter birth details", body: "Name, date, time and place of birth go in once." },
  { title: "See Kundali, dasha, dosha and yog", body: "Read the chart and its periods together before you advise." },
  { title: "Pick upay and ratna", body: "Choose remedies and gemstones for this client's prescription." },
  { title: "Print or share the PDF", body: "Hand over a clean, readable prescription." },
  { title: "Client history is saved", body: "Open the same client next time without typing everything again." },
];

export interface Feature { slug: string; name: L; summary: L; points: Record<Lang, string[]>; detail: string; seoTitle: string }

const f = (slug: string, en: string, hi: string, sEn: string, sHi: string, pEn: string[], pHi: string[], seoTitle: string, detail: string): Feature =>
  ({ slug, name: { en, hi }, summary: { en: sEn, hi: sHi }, points: { en: pEn, hi: pHi }, seoTitle, detail });

export const features: Feature[] = [
  f("prescription-pad", "Prescription pad", "पर्चा पैड", "Write upay and ratna prescriptions and print or share them as a PDF.", "उपाय और रत्न का पर्चा बनाएँ और PDF के रूप में प्रिंट या शेयर करें।",
    ["Pick upay and ratna", "Print or share as PDF", "Saved to the client's history"], ["उपाय और रत्न चुनें", "PDF प्रिंट या शेयर करें", "ग्राहक के इतिहास में सेव"],
    "Astrology prescription software", "A handwritten parchi is easy to lose and hard to read a month later. The prescription pad keeps your advice legible and attached to the client it was written for."),
  f("kundali-chart", "Kundali & Chart", "कुंडली और चार्ट", "View the client's Kundali chart from the birth details you enter.", "भरे गए जन्म विवरण से ग्राहक की कुंडली देखें।",
    ["Built from birth details", "Chart beside your prescription work", "Saved with the client"], ["जन्म विवरण से तैयार", "पर्चे के काम के साथ चार्ट", "ग्राहक के साथ सेव"],
    "Kundali software for astrologers", "The chart is the starting point of a consultation. Enter the birth details once and return to the same Kundali whenever the client comes back."),
  f("yog", "Yog", "योग", "Review the yog in a client's chart.", "ग्राहक की कुंडली के योग देखें।",
    ["Yog listed with the chart", "Read alongside dasha and dosha", "Supports your own judgement"], ["चार्ट के साथ योग की सूची", "दशा और दोष के साथ पढ़ें", "आपके विवेक में सहायक"],
    "Yog analysis in Kundali software", "See yog next to the chart so you can weigh them during the consultation. The interpretation remains yours."),
  f("ashtakvarg", "Ashtakvarg", "अष्टकवर्ग", "View Ashtakvarg for the client's chart.", "ग्राहक की कुंडली का अष्टकवर्ग देखें।",
    ["Ashtakvarg view", "Same birth details, no re-typing", "Part of the client's chart work"], ["अष्टकवर्ग दृश्य", "वही जन्म विवरण, दोबारा टाइप नहीं", "ग्राहक के चार्ट का हिस्सा"],
    "Ashtakvarg software", "Check Ashtakvarg without preparing a separate sheet by hand."),
  f("dasha", "Dasha", "दशा", "See the dasha periods for a client.", "ग्राहक की दशा अवधि देखें।",
    ["Dasha periods in one view", "Read with the chart", "Useful while choosing upay"], ["एक दृश्य में दशा अवधि", "चार्ट के साथ पढ़ें", "उपाय चुनते समय उपयोगी"],
    "Dasha calculation software for astrologers", "Timing matters in advice. Keep the dasha view close while you decide what to suggest."),
  f("dosha", "Dosha", "दोष", "Check dosha in the client's chart.", "ग्राहक की कुंडली में दोष जाँचें।",
    ["Dosha view with the chart", "Choose upay in the same flow", "Recorded in your prescription"], ["चार्ट के साथ दोष", "उसी क्रम में उपाय चुनें", "पर्चे में दर्ज"],
    "Dosha check software", "Review dosha and move straight to the remedies you want to recommend."),
  f("kp", "KP", "के.पी.", "Use the KP view for astrologers who follow Krishnamurti Paddhati.", "कृष्णमूर्ति पद्धति वाले ज्योतिषियों के लिए KP दृश्य।",
    ["KP view", "Uses the saved birth details", "Sits alongside the other chart views"], ["KP दृश्य", "सेव किए जन्म विवरण का उपयोग", "अन्य चार्ट दृश्यों के साथ"],
    "KP astrology software", "If your practice uses Krishnamurti Paddhati, the KP view works from the same client record as everything else."),
  f("kundali-milan", "Kundali Milan", "कुंडली मिलान", "Match two Kundalis for a marriage consultation.", "विवाह परामर्श के लिए दो कुंडलियों का मिलान करें।",
    ["Compare two charts", "Use saved birth details", "For matchmaking consultations"], ["दो कुंडलियों की तुलना", "सेव किए जन्म विवरण", "विवाह मिलान परामर्श के लिए"],
    "Kundali Milan software", "Families often ask for a match check. Run Kundali Milan from the details you already have."),
  f("client-records", "Client records", "ग्राहक रिकॉर्ड", "Keep each client's history with tags, notes and family.", "हर ग्राहक का इतिहास टैग, नोट्स और परिवार के साथ रखें।",
    ["Tags and notes", "Family members", "Past prescriptions in history"], ["टैग और नोट्स", "परिवार के सदस्य", "पिछले पर्चे इतिहास में"],
    "Client record software for astrologers", "A register cannot be searched well and does not connect a family. Client records keep notes, tags and relatives together."),
  f("gemstone-catalog", "Gemstone catalog", "रत्न सूची", "Choose ratna from a gemstone catalog while prescribing.", "पर्चा बनाते समय रत्न सूची से रत्न चुनें।",
    ["Gemstone catalog", "Pick ratna into a prescription", "Consistent naming on every PDF"], ["रत्न सूची", "रत्न सीधे पर्चे में जोड़ें", "हर PDF पर एक जैसे नाम"],
    "Gemstone (ratna) catalog for astrologers", "Pick ratna from a catalog instead of writing names from memory each time."),
];

export const comingSoon = ["Booking page", "Calendar", "Client management", "Earnings"];

export const hotspots = [
  { title: "Birth details", body: "Entered once, then reused across the chart views." },
  { title: "Kundali chart", body: "The North Indian style chart for the client (sample shown)." },
  { title: "Dasha and dosha", body: "Periods and dosha shown beside the chart." },
  { title: "Upay and ratna", body: "Pick remedies and gemstones for the prescription." },
  { title: "Print or share PDF", body: "Turn the prescription into a PDF for your client." },
];

export interface Plan { id: "free" | "growth" | "unlimited"; name: string; price: string; period: string; points: string[]; todo?: string }
export const plans: Plan[] = [
  { id: "free", name: "Free", price: "₹0", period: "", points: ["Start with the live demo"], todo: "Confirm Free plan features, limits and sign-up link" },
  { id: "growth", name: "Growth", price: "₹1,499", period: "/month", points: ["50 bookings per month"], todo: "Confirm other Growth inclusions and taxes (GST)" },
  { id: "unlimited", name: "Unlimited", price: "₹2,499", period: "/month", points: ["Unlimited bookings"], todo: "Confirm other Unlimited inclusions and taxes (GST)" },
];

export const faqs: { q: L; a: L }[] = [
  { q: { en: "Who is KundaliPad for?", hi: "KundaliPad किसके लिए है?" }, a: { en: "Vedic astrologers in India who want to prepare prescriptions and keep client records in one place.", hi: "भारत के वैदिक ज्योतिषी, जो पर्चे और ग्राहक रिकॉर्ड एक जगह रखना चाहते हैं।" } },
  { q: { en: "Can I try it before paying?", hi: "क्या पैसे देने से पहले आज़मा सकते हैं?" }, a: { en: "Yes. The demo uses a separate read-only account with made-up data.", hi: "हाँ। डेमो एक अलग, केवल-पढ़ने वाले खाते और काल्पनिक डेटा पर चलता है।" } },
  { q: { en: "Can I buy a paid plan today?", hi: "क्या आज पेड प्लान ख़रीद सकते हैं?" }, a: { en: "Not yet. Growth and Unlimited are coming soon; you can join the waitlist.", hi: "अभी नहीं। Growth और Unlimited जल्द आ रहे हैं; आप वेटलिस्ट में जुड़ सकते हैं।" } },
  { q: { en: "Are online booking and earnings available?", hi: "क्या ऑनलाइन बुकिंग और कमाई का हिसाब उपलब्ध है?" }, a: { en: "Not yet. Booking page, calendar, client management and earnings are coming soon.", hi: "अभी नहीं। बुकिंग पेज, कैलेंडर, क्लाइंट मैनेजमेंट और कमाई जल्द आएँगे।" } },
  { q: { en: "Does the software give the advice?", hi: "क्या सलाह सॉफ़्टवेयर देता है?" }, a: { en: "You do. KundaliPad helps you view the chart and write your prescription; the upay and ratna are your choice.", hi: "सलाह आप देते हैं। KundaliPad चार्ट दिखाने और पर्चा लिखने में मदद करता है; उपाय और रत्न आप चुनते हैं।" } },
  { q: { en: "Does the demo contain real client data?", hi: "क्या डेमो में असली ग्राहकों का डेटा है?" }, a: { en: "No. It contains only fake sample records, reset every night.", hi: "नहीं। उसमें केवल काल्पनिक नमूना रिकॉर्ड हैं, जो हर रात रीसेट होते हैं।" } },
];

export const nav = [
  { href: "/#how", label: "How it works" }, { href: "/#features", label: "Features" }, { href: "/#demo", label: "Demo" },
  { href: "/#pricing", label: "Pricing" }, { href: "/#faq", label: "FAQ" }, { href: "/blog", label: "Blog" },
];
