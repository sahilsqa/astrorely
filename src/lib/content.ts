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

export const services = [
  {
    icon: "career",
    titleEn: "Career & Business",
    titleHi: "करियर और व्यापार",
    descEn: "Timing for job changes, promotions, and business ventures based on your dasha and transits.",
    descHi: "दशा और गोचर के आधार पर नौकरी, पदोन्नति और व्यापार के शुभ समय।",
  },
  {
    icon: "marriage",
    titleEn: "Marriage & Kundli",
    titleHi: "विवाह और कुंडली",
    descEn: "Compatibility analysis, marriage timing, and relationship guidance through Vedic principles.",
    descHi: "अष्टकूट मिलान, विवाह का समय और संबंधों पर वैदिक मार्गदर्शन।",
  },
  {
    icon: "health",
    titleEn: "Health & Wellbeing",
    titleHi: "स्वास्थ्य और कल्याण",
    descEn: "Planetary influences on vitality and practical remedial measures from classical texts.",
    descHi: "ग्रहों का स्वास्थ्य पर प्रभाव और शास्त्रोक्त उपाय।",
  },
  {
    icon: "general",
    titleEn: "Life Guidance",
    titleHi: "जीवन मार्गदर्शन",
    descEn: "General horoscope reading covering finance, family, education, and spiritual direction.",
    descHi: "धन, परिवार, शिक्षा और आध्यात्मिक दिशा सहित समग्र ज्योतिष परामर्श।",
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
    { value: "career", label: "Career" },
    { value: "love", label: "Love / Marriage" },
    { value: "health", label: "Health" },
    { value: "general", label: "General" },
    { value: "other", label: "Other" },
  ],
  hi: [
    { value: "career", label: "करियर" },
    { value: "love", label: "प्रेम / विवाह" },
    { value: "health", label: "स्वास्थ्य" },
    { value: "general", label: "सामान्य" },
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
