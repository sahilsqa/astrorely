import type { Locale } from "./site-config";

export type ServiceItem = {
  slug: string;
  nameEn: string;
  nameHi: string;
  descEn: string;
  descHi: string;
  priceInr: number;
  practitioners?: string;
};

export type ServiceCategoryData = {
  id: string;
  icon: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  practitioners?: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategoryData[] = [
  {
    id: "soulbound",
    icon: "marriage",
    titleEn: "Marriage & Children Astrology",
    titleHi: "विवाह और संतान ज्योतिष",
    subtitleEn: "Kundali matchmaking, marriage, and family guidance",
    subtitleHi: "कुंडली मिलान, विवाह और परिवार मार्गदर्शन",
    practitioners: "Naveen, Niishuu, Nitin",
    items: [
      {
        slug: "kundali-matchmaking-consultation",
        nameEn: "Kundali Matchmaking Consultation",
        nameHi: "कुंडली मिलान परामर्श",
        descEn: "Advanced compatibility and mental tuning analysis.",
        descHi: "उन्नत मिलान और मानसिक सामंजस्य विश्लेषण।",
        priceInr: 501,
      },
      {
        slug: "marriage-consultation",
        nameEn: "Marriage Consultation",
        nameHi: "विवाह परामर्श",
        descEn: "Identifying planetary factors causing delays or friction.",
        descHi: "विवाह में देरी या कष्ट के ग्रह कारणों की पहचान।",
        priceInr: 501,
      },
      {
        slug: "tie-the-knot-guidance-consultation",
        nameEn: "Tie-The-Knot guidance/Consultation",
        nameHi: "Tie-The-Knot मार्गदर्शन/परामर्श",
        descEn: "Chart diagnostics combined with relationship counselling.",
        descHi: "कुंडली विश्लेषण के साथ संबंध परामर्श।",
        priceInr: 799,
      },
      {
        slug: "love-relationship-consultation",
        nameEn: "Love & Relationship Consultation",
        nameHi: "प्रेम और संबंध परामर्श",
        descEn: "Planetary compatibility, emotional tuning, and relationship guidance.",
        descHi: "प्रेम संबंधों, भावनात्मक तालमेल और अनुकूलता के लिए ग्रह अंतर्दृष्टि और परामर्श।",
        priceInr: 501,
        practitioners: "Niishuu",
      },
      {
        slug: "child-profile-conception-consultation",
        nameEn: "Child Profile & Conception Consultation",
        nameHi: "संतान प्रोफ़ाइल और गर्भधारण परामर्श",
        descEn: "Pediatric chart mapping for natural strengths, growth, and conception guidance.",
        descHi: "बच्चों की कुंडली से प्राकृतिक गुण और विकास मार्गदर्शन।",
        priceInr: 751,
      },
    ],
  },
  {
    id: "destiny",
    icon: "career",
    titleEn: "Career & Business Astrology",
    titleHi: "करियर और व्यापार ज्योतिष",
    subtitleEn: "Job, business, and finance guidance",
    subtitleHi: "नौकरी, व्यापार और वित्त मार्गदर्शन",
    practitioners: "Naveen, Niishuu, Nitin",
    items: [
      {
        slug: "career-consultation",
        nameEn: "Career Consultation",
        nameHi: "करियर परामर्श",
        descEn: "10th House analysis for job vs. business selection.",
        descHi: "10वें भाव के विश्लेषण से नौकरी या व्यापार का चुनाव।",
        priceInr: 501,
      },
      {
        slug: "foreign-settlement-consultation",
        nameEn: "Foreign Settlement Consultation",
        nameHi: "विदेश प्रवास एवं सेटलमेंट परामर्श",
        descEn: "12th, 9th, and 4th house planetary analysis for study abroad, work visa, and PR/settlement.",
        descHi: "विदेश अध्ययन, जॉब वीज़ा और पीआर/सेटलमेंट के लिए 12वें, 9वें और 4वें भाव का ग्रह विश्लेषण।",
        priceInr: 501,
      },
      {
        slug: "business-consultation",
        nameEn: "Business Consultation",
        nameHi: "व्यापार परामर्श",
        descEn: "Identifying auspicious windows for job changes and promotions.",
        descHi: "नौकरी बदलाव और पदोन्नति के शुभ समय की पहचान।",
        priceInr: 751,
      },
      {
        slug: "finance-related-consultation",
        nameEn: "Finance Related Consultation",
        nameHi: "वित्त संबंधी परामर्श",
        descEn: "Chart-based guidance on money flow, savings, and financial timing.",
        descHi: "कुंडली के आधार पर धन प्रवाह, बचत और वित्तीय समय का मार्गदर्शन।",
        priceInr: 501,
      },
    ],
  },
  {
    id: "career-alignment",
    icon: "alignment",
    titleEn: "Career Counselling",
    titleHi: "करियर परामर्श",
    subtitleEn: "Professional growth and career change",
    subtitleHi: "पेशेवर विकास और करियर परिवर्तन",
    items: [
      {
        slug: "career-alignment-counselling",
        nameEn: "Career Alignment Counselling",
        nameHi: "Career Alignment Counselling",
        descEn: "Chart-informed guidance to align your skills, values, and professional path.",
        descHi: "कौशल, मूल्यों और करियर दिशा को सामंजस्य में लाने के लिए कुंडली-आधारित मार्गदर्शन।",
        priceInr: 501,
        practitioners: "Naveen, Sahil",
      },
      {
        slug: "job-guidance",
        nameEn: "Job guidance",
        nameHi: "नौकरी मार्गदर्शन",
        descEn: "Support through job changes, gaps, and uncertainty.",
        descHi: "नौकरी बदलाव, अंतराल और अनिश्चितता में सहायता।",
        priceInr: 501,
        practitioners: "Naveen, Sahil",
      },
      {
        slug: "it-tech-career-guidance",
        nameEn: "IT & Tech Career guidance",
        nameHi: "IT & Tech करियर मार्गदर्शन",
        descEn: "Specialised counselling for tech professionals changing roles, skills, or career tracks.",
        descHi: "टेक पेशेवरों के लिए भूमिका, स्किल या करियर ट्रैक बदलने पर विशेष परामर्श।",
        priceInr: 751,
        practitioners: "Sahil",
      },
    ],
  },
  {
    id: "mental",
    icon: "healing",
    titleEn: "Mental Healing & Strength Counselling",
    titleHi: "मानसिक उपचार और शक्ति परामर्श",
    subtitleEn: "Wellness and emotional support",
    subtitleHi: "कल्याण और भावनात्मक सहायता",
    items: [
      {
        slug: "personal-healing-stress-management",
        nameEn: "Personal Healing & Stress Management",
        nameHi: "Personal Healing & Stress Management",
        descEn: "Private, 1-on-1 wellness and stress-management counselling.",
        descHi: "निजी, एक-से-एक स्वास्थ्य और तनाव प्रबंधन परामर्श।",
        priceInr: 751,
        practitioners: "Naveen, Niishuu",
      },
      {
        slug: "emotional-wellness-support",
        nameEn: "Emotional Wellness Support",
        nameHi: "भावनात्मक स्वास्थ्य सहायता",
        descEn: "Emotional guidance for breakups, divorce, or personal grief.",
        descHi: "ब्रेकअप, तलाक या व्यक्तिगत शोक में भावनात्मक मार्गदर्शन।",
        priceInr: 751,
        practitioners: "Naveen, Niishuu",
      },
    ],
  },
  {
    id: "gemstone",
    icon: "gemstone",
    titleEn: "AstroRely Certified Gemstone Advisory",
    titleHi: "AstroRely Certified Gemstone Advisory",
    subtitleEn: "Chart-specific remedies",
    subtitleHi: "कुंडली-विशिष्ट उपाय",
    practitioners: "Naveen, Niishuu, Nitin",
    items: [
      {
        slug: "chart-specific-gemstone-recommendation",
        nameEn: "Chart-Specific Gemstone Recommendation",
        nameHi: "Chart-Specific Gemstone Recommendation",
        descEn: "Identifying the exact stone, weight, and metal needed.",
        descHi: "सही रत्न, वजन और धातु की पहचान।",
        priceInr: 501,
      },
    ],
  },
  {
    id: "tarot",
    icon: "general",
    titleEn: "Tarot",
    titleHi: "टैरो",
    subtitleEn: "Book a tarot reading",
    subtitleHi: "टैरो रीडिंग बुक करें",
    practitioners: "Naveen, Niishuu, Nitin",
    items: [
      {
        slug: "tarot-reading",
        nameEn: "Tarot Reading",
        nameHi: "टैरो रीडिंग",
        descEn: "A focused tarot session with your chosen reader.",
        descHi: "अपने चुने हुए रीडर के साथ केंद्रित टैरो सत्र।",
        priceInr: 499,
      },
    ],
  },
];

export const howItWorks = [
  {
    step: 1,
    titleEn: "Choose astrologer & service",
    titleHi: "ज्योतिषी और सेवा चुनें",
    descEn: "Pick an astrologer and the service you need, then book or continue on WhatsApp.",
    descHi: "ज्योतिषी और सेवा चुनें, फिर बुक करें या WhatsApp पर जारी रखें।",
  },
  {
    step: 2,
    titleEn: "Book your slot",
    titleHi: "समय बुक करें",
    descEn: "Use the calendar to confirm your session, or message us on WhatsApp.",
    descHi: "कैलेंडर से सत्र कन्फर्म करें, या WhatsApp पर संदेश भेजें।",
  },
  {
    step: 3,
    titleEn: "Pay via UPI QR",
    titleHi: "UPI QR से भुगतान",
    descEn: "Select your service to see the amount and scan the UPI QR code to pay.",
    descHi: "सेवा चुनें, राशि देखें और UPI QR स्कैन करके भुगतान करें।",
  },
];

export const astrologyExplainer = {
  titleEn: "How Vedic Astrology Works",
  titleHi: "वैदिक ज्योतिष कैसे काम करता है",
  introEn:
    "Vedic astrology (Jyotish) reads the map of the sky at your birth — the positions of the Sun, Moon, and planets across twelve houses — to understand your nature, timing, and life patterns.",
  introHi:
    "वैदिक ज्योतिष (ज्योतिष) आपके जन्म के समय आकाश का नक्शा पढ़ता है — सूर्य, चंद्रमा और ग्रहों की बारह भावों में स्थिति — जिससे आपका स्वभाव, समय और जीवन की दिशा समझी जाती है।",
  points: [
    {
      labelEn: "Birth Chart (Kundli)",
      labelHi: "जन्म कुंडली",
      descEn: "Your unique chart is cast from exact birth date, time, and place — no two charts are alike.",
      descHi: "सटीक जन्म तिथि, समय और स्थान से आपकी अद्वितीय कुंडली बनती है।",
    },
    {
      labelEn: "Nine Grahas",
      labelHi: "नव ग्रह",
      descEn: "Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu & Ketu — each governs different life themes.",
      descHi: "सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — प्रत्येक जीवन के अलग पहलू को दर्शाते हैं।",
    },
    {
      labelEn: "Dasha & Transits",
      labelHi: "दशा और गोचर",
      descEn: "Planetary periods and current movements reveal when events are likely to unfold — not fixed fate, but cosmic timing.",
      descHi: "ग्रहों की दशा और गोचर बताते हैं कि घटनाएँ कब संभावित हैं — यह नियति नहीं, बल्कि समय का संकेत है।",
    },
  ],
};

export const topicOptions: Record<Locale, { value: string; label: string }[]> = {
  en: [
    { value: "soulbound", label: "Marriage & Children Astrology" },
    { value: "destiny", label: "Career & Business Astrology" },
    { value: "career-alignment", label: "Career Counselling" },
    { value: "mental", label: "Mental Healing & Strength Counselling" },
    { value: "gemstone", label: "Certified Gemstone Advisory" },
    { value: "tarot", label: "Tarot Reading" },
    { value: "other", label: "Other" },
  ],
  hi: [
    { value: "soulbound", label: "विवाह और संतान ज्योतिष" },
    { value: "destiny", label: "करियर और व्यापार ज्योतिष" },
    { value: "career-alignment", label: "करियर परामर्श" },
    { value: "mental", label: "मानसिक उपचार और शक्ति परामर्श" },
    { value: "gemstone", label: "Certified Gemstone Advisory" },
    { value: "tarot", label: "टैरो रीडिंग" },
    { value: "other", label: "अन्य" },
  ],
};

export const aboutIntro: Record<Locale, string[]> = {
  en: [
    "We are AstroRely’s Lead Astrologers, practicing Jyotish Shastra with a focus on classical Parashari principles. Our consultations combine birth-chart analysis, dasha periods, planetary transits, and practical counselling to help you gain clarity on important life decisions.",
    "We offer personalized guidance across marriage & kundali matchmaking, children & family planning, career & business, job and career transitions, workplace & leadership challenges, emotional wellness, and gemstone, crystal & Rudraksha advisory.",
    "We believe astrology is a lamp on the path, not a cage. Our goal is to provide thoughtful, private, and practical guidance — helping you understand possibilities and make informed decisions.",
    "Consultations available in English & Hindi via phone or WhatsApp during scheduled IST hours.",
  ],
  hi: [
    "हम AstroRely के मुख्य ज्योतिषी हैं, शास्त्रीय पाराशरी सिद्धांतों पर केंद्रित ज्योतिष शास्त्र का अभ्यास करते हैं। हमारे परामर्श में जन्म-कुंडली विश्लेषण, दशा अवधि, ग्रह गोचर और व्यावहारिक काउंसलिंग शामिल है, ताकि महत्वपूर्ण निर्णयों में स्पष्टता मिले।",
    "हम विवाह और कुंडली मिलान, संतान और परिवार नियोजन, करियर और व्यापार, नौकरी और करियर परिवर्तन, कार्यस्थल और नेतृत्व चुनौतियाँ, भावनात्मक स्वास्थ्य, तथा रत्न, क्रिस्टल और रुद्राक्ष सलाह पर व्यक्तिगत मार्गदर्शन देते हैं।",
    "हम मानते हैं कि ज्योतिष मार्ग पर दीपक है, पिंजरा नहीं। हमारा लक्ष्य विचारशील, निजी और व्यावहारिक मार्गदर्शन देना है — संभावनाओं को समझने और सूझ-बूझ से निर्णय लेने में मदद।",
    "परामर्श अंग्रेज़ी और हिंदी में फ़ोन या WhatsApp पर, निर्धारित IST समय में उपलब्ध है।",
  ],
};

export const LEAD_ASTROLOGER_SLUGS = ["naveen", "nishu", "nitin"] as const;

export const astrologerProfiles = [
  {
    slug: "naveen",
    nameEn: "Astro Naveen",
    nameHi: "एस्ट्रो नवीन",
    titleEn: "Lead Vedic Astrologer",
    titleHi: "मुख्य वैदिक ज्योतिषी",
    photo: "/astrologers/naveen.jpg",
    calendlyUrl: "https://calendly.com/astrorely/consultation",
    isTarot: true,
    sortOrder: 0,
    hoursEn: "8:00 AM – 2:00 PM · 4:00 PM – 10:00 PM (IST, every day)",
    hoursHi: "सुबह 8:00 – दोपहर 2:00 · शाम 4:00 – रात 10:00 (IST, प्रतिदिन)",
    bioEn:
      "He specializes in Kundali matchmaking, marriage counseling and career or business astrology. He also provides job guidance, career alignment counseling, personal healing, and stress management support.",
    bioHi:
      "वे कुंडली मिलान, विवाह परामर्श और करियर या व्यापार ज्योतिष में विशेषज्ञ हैं। वे नौकरी मार्गदर्शन, करियर संरेखण परामर्श, व्यक्तिगत उपचार और तनाव प्रबंधन भी देते हैं।",
  },
  {
    slug: "nishu",
    nameEn: "Astro Niishuu",
    nameHi: "एस्ट्रो नीशू",
    titleEn: "Vedic Astrologer",
    titleHi: "वैदिक ज्योतिषी",
    photo: "/astrologers/nishu.jpg",
    calendlyUrl: "https://calendly.com/astrorely/consultation",
    isTarot: true,
    sortOrder: 1,
    hoursEn: "11:00 AM – 2:00 PM · 4:00 PM – 6:00 PM · 9:00 PM – 11:00 PM (IST, every day)",
    hoursHi: "सुबह 11:00 – दोपहर 2:00 · शाम 4:00 – 6:00 · रात 9:00 – 11:00 (IST, प्रतिदिन)",
    bioEn:
      "She delivers expert astrology for marriage Kundalis, matchmaking, progeny planning, and relationship counseling. Her sessions combine sharp planetary insights for family harmony with personal mental healing support.",
    bioHi:
      "वे विवाह कुंडली, मिलान, संतान योजना और संबंध परामर्श में विशेषज्ञ ज्योतिष देती हैं। उनके सत्र पारिवारिक सामंजस्य के लिए ग्रह अंतर्दृष्टि को व्यक्तिगत मानसिक उपचार से जोड़ते हैं।",
  },
  {
    slug: "nitin",
    nameEn: "Astro Nitin",
    nameHi: "एस्ट्रो नितिन",
    titleEn: "Vedic Astrologer",
    titleHi: "वैदिक ज्योतिषी",
    photo: "/astrologers/nitin.jpg",
    calendlyUrl: "https://calendly.com/astrorely/consultation",
    isTarot: true,
    sortOrder: 2,
    hoursEn: "9:00 AM – 10:00 AM · 9:00 PM – 10:00 PM (IST, every day)",
    hoursHi: "सुबह 9:00 – 10:00 · रात 9:00 – 10:00 (IST, प्रतिदिन)",
    bioEn:
      "He offers focused astrology in career development, business consulting, and Kundali matchmaking, combining job guidance with personal healing for overall well-being.",
    bioHi:
      "वे करियर विकास, व्यापार परामर्श और कुंडली मिलान में केंद्रित ज्योतिष देते हैं, और नौकरी मार्गदर्शन को समग्र स्वास्थ्य के लिए व्यक्तिगत उपचार से जोड़ते हैं।",
  },
  {
    slug: "sahil",
    nameEn: "Sahil",
    nameHi: "साहिल",
    titleEn: "Career Counsellor",
    titleHi: "करियर काउंसलर",
    photo: "/astrologer-placeholder.svg",
    calendlyUrl: "https://calendly.com/astrorely/consultation",
    isTarot: false,
    sortOrder: 3,
    hoursEn: "",
    hoursHi: "",
    bioEn: "Career alignment, job guidance, and IT & tech career counselling.",
    bioHi: "करियर संरेखण, नौकरी मार्गदर्शन, और IT एवं टेक करियर परामर्श।",
  },
];

export function isLeadAstrologer(slug: string) {
  return (LEAD_ASTROLOGER_SLUGS as readonly string[]).includes(slug);
}

export function parsePractitioners(value?: string | null): string[] {
  return (value ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function practitionerToSlug(name: string): string {
  const normalized = name.replace(/^astro\s+/i, "").trim().toLowerCase();
  if (normalized === "naviin") return "naveen";
  if (normalized === "niishuu" || normalized === "nishu") return "nishu";
  return normalized;
}

export function hourSlots(hours?: string | null): string[] {
  if (!hours) return [];
  return hours
    .replace(/\s*\(IST.*$/i, "")
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean);
}

export type OfferedService = {
  categoryId: string;
  categoryTitleEn: string;
  categoryTitleHi: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  descEn: string;
  descHi: string;
  priceInr: number;
};

export function servicesForAstrologerSlug(slug: string): OfferedService[] {
  const results: OfferedService[] = [];

  for (const category of serviceCategories) {
    for (const item of category.items) {
      const who = item.practitioners || category.practitioners || "";
      const slugs = parsePractitioners(who).map(practitionerToSlug);
      if (slugs.includes(slug)) {
        results.push({
          categoryId: category.id,
          categoryTitleEn: category.titleEn,
          categoryTitleHi: category.titleHi,
          slug: item.slug,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          descEn: item.descEn,
          descHi: item.descHi,
          priceInr: item.priceInr,
        });
      }
    }
  }

  return results;
}
