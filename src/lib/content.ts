import type { Locale } from "./site-config";

export const schedule = [
  {
    daysEn: "Monday – Friday",
    daysHi: "सोमवार – शुक्रवार",
    hoursEn: "10:00 AM – 1:00 PM, 5:00 PM – 8:00 PM",
    hoursHi: "10:00 AM – 1:00 PM, 5:00 PM – 8:00 PM",
    typesEn: "Phone / WhatsApp call",
    typesHi: "फ़ोन / WhatsApp कॉल",
  },
  {
    daysEn: "Saturday",
    daysHi: "शनिवार",
    hoursEn: "10:00 AM – 2:00 PM",
    hoursHi: "10:00 AM – 2:00 PM",
    typesEn: "Phone / WhatsApp call",
    typesHi: "फ़ोन / WhatsApp कॉल",
  },
  {
    daysEn: "Sunday",
    daysHi: "रविवार",
    hoursEn: "Closed",
    hoursHi: "बंद",
    typesEn: "—",
    typesHi: "—",
  },
];

export const pricing = [
  {
    durationEn: "30 minutes",
    durationHi: "30 मिनट",
    price: "₹799",
    descEn: "Focused guidance on one life area",
    descHi: "एक विषय पर केंद्रित मार्गदर्शन",
  },
  {
    durationEn: "60 minutes",
    durationHi: "60 मिनट",
    price: "₹1,499",
    descEn: "In-depth chart reading & remedies discussion",
    descHi: "विस्तृत कुंडली विश्लेषण और उपाय",
  },
];

export const serviceCategories = [
  {
    id: "soulbound",
    icon: "marriage",
    titleEn: "SoulBound & Little Stars",
    titleHi: "SoulBound & Little Stars",
    subtitleEn: "Marriage & Children Advisory",
    subtitleHi: "विवाह और संतान परामर्श",
    items: [
      {
        nameEn: "SoulBound Matchmaking",
        nameHi: "SoulBound Matchmaking",
        descEn: "Advanced compatibility and mental tuning analysis.",
        descHi: "उन्नत मिलान और मानसिक सामंजस्य विश्लेषण।",
      },
      {
        nameEn: "Marriage Path Diagnostic",
        nameHi: "Marriage Path Diagnostic",
        descEn: "Identifying planetary factors causing delays or friction.",
        descHi: "विवाह में देरी या कष्ट के ग्रह कारणों की पहचान।",
      },
      {
        nameEn: "Tie-The-Knot Counselling",
        nameHi: "Tie-The-Knot Counselling",
        descEn: "Chart diagnostics combined with relationship counselling.",
        descHi: "कुंडली विश्लेषण के साथ संबंध परामर्श।",
      },
      {
        nameEn: "Cradle & Conception Analysis",
        nameHi: "Cradle & Conception Analysis",
        descEn: "Family planning timing and constellation-based naming.",
        descHi: "परिवार नियोजन का शुभ समय और नक्षत्र-आधारित नामकरण।",
      },
      {
        nameEn: "Child Profile & Guidance",
        nameHi: "Child Profile & Guidance",
        descEn: "Pediatric chart mapping for natural strengths and growth.",
        descHi: "बच्चों की कुंडली से प्राकृतिक गुण और विकास मार्गदर्शन।",
      },
    ],
  },
  {
    id: "destiny",
    icon: "career",
    titleEn: "Destiny Navigator",
    titleHi: "Destiny Navigator",
    subtitleEn: "Career & Business Astrology",
    subtitleHi: "करियर और व्यापार ज्योतिष",
    items: [
      {
        nameEn: "Pathfinder Consultation",
        nameHi: "Pathfinder Consultation",
        descEn: "10th House analysis for Job vs. Business selection.",
        descHi: "10वें भाव विश्लेषण — नौकरी या व्यापार का चुनाव।",
      },
      {
        nameEn: "Rise & Ascend Blueprint",
        nameHi: "Rise & Ascend Blueprint",
        descEn: "Identifying optimal windows for job switches and promotions.",
        descHi: "नौकरी बदलाव और पदोन्नति के शुभ समय की पहचान।",
      },
      {
        nameEn: "Cosmic Wealth Strategy",
        nameHi: "Cosmic Wealth Strategy",
        descEn: "Financial cycle mapping and business investment timing.",
        descHi: "वित्तीय चक्र मानचित्रण और व्यापारिक निवेश का समय।",
      },
    ],
  },
  {
    id: "career-alignment",
    icon: "alignment",
    titleEn: "Career Alignment Counselling",
    titleHi: "Career Alignment Counselling",
    subtitleEn: "Professional Growth & Transition",
    subtitleHi: "पेशेवर विकास और करियर परिवर्तन",
    items: [
      {
        nameEn: "Career Alignment Counselling",
        nameHi: "Career Alignment Counselling",
        descEn: "Chart-informed guidance to align your skills, values, and professional path.",
        descHi: "कौशल, मूल्यों और करियर दिशा को सामंजस्य में लाने के लिए कुंडली-आधारित मार्गदर्शन।",
      },
      {
        nameEn: "Job-Search Resilience & Transition",
        nameHi: "Job-Search Resilience & Transition",
        descEn: "Support through job changes, gaps, and uncertainty with clarity and confidence.",
        descHi: "नौकरी बदलाव, अंतराल और अनिश्चितता में स्पष्टता और आत्मविश्वास के साथ सहायता।",
      },
      {
        nameEn: "Workplace Dynamics & Leadership Counselling",
        nameHi: "Workplace Dynamics & Leadership Counselling",
        descEn: "Navigating office relationships, team challenges, and leadership growth.",
        descHi: "कार्यस्थल संबंध, टीम चुनौतियाँ और नेतृत्व विकास में मार्गदर्शन।",
      },
      {
        nameEn: "IT & Tech Career Transition",
        nameHi: "IT & Tech Career Transition",
        descEn: "Specialised counselling for tech professionals changing roles, stacks, or career tracks.",
        descHi: "टेक पेशेवरों के लिए भूमिका, स्किल या करियर ट्रैक बदलने में विशेष परामर्श।",
      },
    ],
  },
  {
    id: "mental",
    icon: "healing",
    titleEn: "Mental Healing & Strength Sessions",
    titleHi: "Mental Healing & Strength Sessions",
    subtitleEn: "Wellness & Emotional Support",
    subtitleHi: "कल्याण और भावनात्मक सहायता",
    items: [
      {
        nameEn: "Personal Healing & Stress Management",
        nameHi: "Personal Healing & Stress Management",
        descEn: "Private, 1-on-1 standalone wellness counselling.",
        descHi: "निजी, एक-से-एक स्वास्थ्य और तनाव प्रबंधन परामर्श।",
      },
      {
        nameEn: "Emotional Wellness & Move-On Support",
        nameHi: "Emotional Wellness & Move-On Support",
        descEn: "Guidance for breakups, divorce, or personal grief.",
        descHi: "ब्रेकअप, तलाक या व्यक्तिगत शोक में भावनात्मक मार्गदर्शन।",
      },
      {
        nameEn: "Marriage Counselling",
        nameHi: "Marriage Counselling",
        descEn: "Relationship guidance and chart-based counselling for marriage readiness and harmony.",
        descHi: "विवाह की तैयारी और सामंजस्य के लिए संबंध मार्गदर्शन और कुंडली-आधारित परामर्श।",
      },
    ],
  },
  {
    id: "gemstone",
    icon: "gemstone",
    titleEn: "AstroRely Certified Gemstone Advisory",
    titleHi: "AstroRely Certified Gemstone Advisory",
    subtitleEn: "Chart-Specific Remedies",
    subtitleHi: "कुंडली-विशिष्ट उपाय",
    items: [
      {
        nameEn: "Chart-Specific Gemstone Recommendation",
        nameHi: "Chart-Specific Gemstone Recommendation",
        descEn: "Identifying the exact stone, weight, and metal needed.",
        descHi: "सही रत्न, वजन और धातु की सटीक पहचान।",
      },
      {
        nameEn: "100% Certified Gemstones",
        nameHi: "100% Certified Gemstones",
        descEn: "Sourcing premium, lab-certified stones with verification cards.",
        descHi: "प्रीमियम, प्रयोगशाला-प्रमाणित रत्न और सत्यापन कार्ड।",
      },
      {
        nameEn: "Aura Crystals & Rudraksha Selection",
        nameHi: "Aura Crystals & Rudraksha Selection",
        descEn: "Expert selection of wearable crystals and authentic Rudrakshas.",
        descHi: "पहनने योग्य क्रिस्टल और प्रामाणिक रुद्राक्ष का विशेषज्ञ चयन।",
      },
    ],
  },
];

export const howItWorks = [
  {
    step: 1,
    titleEn: "Reach out",
    titleHi: "संपर्क करें",
    descEn: "Call, WhatsApp, or fill the contact form with your question and birth details (date, time, place).",
    descHi: "कॉल, WhatsApp या संपर्क फ़ॉर्म भरें — अपना प्रश्न और जन्म विवरण (तिथि, समय, स्थान) साझा करें।",
  },
  {
    step: 2,
    titleEn: "Confirm your slot",
    titleHi: "समय तय करें",
    descEn: "We confirm a consultation time during our available hours (IST). You'll receive a reply within 24 hours.",
    descHi: "उपलब्ध समय (IST) में परामर्श का स्लॉट तय होगा। 24 घंटे के भीतर उत्तर मिलेगा।",
  },
  {
    step: 3,
    titleEn: "Consult & pay offline",
    titleHi: "परामर्श और भुगतान",
    descEn: "Join via phone or WhatsApp. Payment details (UPI) are shared privately after booking is confirmed.",
    descHi: "फ़ोन या WhatsApp पर परामर्श। बुकिंग पुष्टि के बाद भुगतान विवरण (UPI) साझा किया जाएगा।",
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
    { value: "soulbound", label: "SoulBound & Little Stars (Marriage & Children)" },
    { value: "destiny", label: "Destiny Navigator (Career & Business)" },
    { value: "career-alignment", label: "Career Alignment Counselling" },
    { value: "mental", label: "Mental Healing & Strength" },
    { value: "gemstone", label: "Certified Gemstone Advisory" },
    { value: "other", label: "Other" },
  ],
  hi: [
    { value: "soulbound", label: "SoulBound & Little Stars (विवाह और संतान)" },
    { value: "destiny", label: "Destiny Navigator (करियर और व्यापार)" },
    { value: "career-alignment", label: "Career Alignment Counselling" },
    { value: "mental", label: "Mental Healing & Strength" },
    { value: "gemstone", label: "Certified Gemstone Advisory" },
    { value: "other", label: "अन्य" },
  ],
};

export const aboutBio: Record<Locale, string[]> = {
  en: [
    "I am Pt. Vikram Sharma, a Vedic astrologer with over 18 years of practice in Jyotish Shastra. My readings draw from classical Parashari principles — examining your birth chart, dasha periods, and planetary transits to offer clear, practical guidance.",
    "I believe astrology is a lamp on the path, not a cage. Every consultation is private, thoughtful, and focused on helping you make informed decisions about career, relationships, health, and life's important transitions.",
    "Consultations are available in English and Hindi via phone or WhatsApp, during scheduled hours (IST).",
  ],
  hi: [
    "मैं पं. विक्रम शर्मा हूँ — 18 वर्षों से ज्योतिष शास्त्र का अभ्यास कर रहा हूँ। मेरे विश्लेषण classical Parashari सिद्धांतों पर आधारित हैं — जन्म कुंडली, दशा और गोचर से स्पष्ट, व्यावहारिक मार्गदर्शन।",
    "मेरा मानना है कि ज्योतिष मार्ग पर दीपक है, बंधन नहीं। हर परामर्श निजी, गंभीर और सोच-समझकर निर्णय लेने में सहायक है — करियर, संबंध, स्वास्थ्य और जीवन के महत्वपूर्ण मोड़ पर।",
    "अंग्रेज़ी और हिंदी में फ़ोन या WhatsApp पर, निर्धारित समय (IST) में परामर्श उपलब्ध है।",
  ],
};
