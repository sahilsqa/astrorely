import type { Locale } from "./site-config";

export const navLabels: Record<
  Locale,
  { home: string; about: string; services: string; tarot: string; consult: string; contact: string }
> = {
  en: {
    home: "Home",
    about: "Astrologers",
    services: "Services",
    tarot: "Tarot",
    consult: "Consult",
    contact: "Contact",
  },
  hi: {
    home: "होम",
    about: "ज्योतिषी",
    services: "सेवाएँ",
    tarot: "टैरो",
    consult: "परामर्श",
    contact: "संपर्क",
  },
};

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

export function switchLocalePath(currentLocale: Locale, pathname: string): string {
  const other: Locale = currentLocale === "en" ? "hi" : "en";
  const stripped = pathname.replace(/^\/(en|hi)/, "") || "";
  return `/${other}${stripped}`;
}
