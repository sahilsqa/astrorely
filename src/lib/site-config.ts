export const siteConfig = {
  name: "Astrorely",
  tagline: "Astrology You Can Rely On",
  taglineHi: "ज्योतिष जिस पर भरोसा कर सकते हैं",
  logo: "/astrorely-logo.jpg",
  domain: "astrorely.com",
  url: "https://astrorely.com",
  phone: "+919193356165",
  phoneDisplay: "+91 91933 56165",
  whatsapp: "919193356165",
  email: "contact@astrorely.com",
  astrologer: {
    name: "Astro Naveen",
    nameHi: "एस्ट्रो नवीन",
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
