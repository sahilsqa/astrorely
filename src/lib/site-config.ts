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
  email: "consult@astrorely.com",
  upiId: "192181@ybl",
  languages: ["English", "Hindi"],
  languagesHi: ["अंग्रेज़ी", "हिंदी"],
  responseTimeHours: 24,
  locales: ["en", "hi"] as const,
  defaultLocale: "en" as const,
};

export type Locale = (typeof siteConfig.locales)[number];
