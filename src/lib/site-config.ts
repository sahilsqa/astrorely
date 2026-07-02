export const siteConfig = {
  name: "Astrorely",
  tagline: "Astrology You Can Rely On",
  taglineHi: "ज्योतिष जिस पर भरोसा कर सकते हैं",
  logo: "/astrorely-logo.jpg",
  domain: "astrorely.com",
  url: "https://astrorely.com",
  phone: "+919876543210",
  phoneDisplay: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "contact@astrorely.com",
  astrologer: {
    name: "Pt. Vikram Sharma",
    nameHi: "पं. विक्रम शर्मा",
    title: "Vedic Astrologer",
    titleHi: "वैदिक ज्योतिषी",
    experienceYears: 18,
    languages: ["English", "Hindi"],
    languagesHi: ["अंग्रेज़ी", "हिंदी"],
    photo: "/astrologer-placeholder.svg",
  },
  responseTimeHours: 24,
  locales: ["en", "hi"] as const,
  defaultLocale: "en" as const,
};

export type Locale = (typeof siteConfig.locales)[number];
