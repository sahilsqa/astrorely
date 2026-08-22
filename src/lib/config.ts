import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

export async function getSiteSettings() {
  return prisma.siteSettings.findUnique({ where: { id: "default" } });
}

export async function getSiteSettingsWithFallback() {
  const settings = await getSiteSettings();
  if (settings) return settings;

  return {
    id: "default",
    phone: siteConfig.phone,
    phoneDisplay: siteConfig.phoneDisplay,
    whatsapp: siteConfig.whatsapp,
    email: siteConfig.email,
    defaultCalendlyUrl: "https://calendly.com/astrorely/consultation",
    upiQrUrl: "/payment-qr.png",
    taglineEn: siteConfig.tagline,
    taglineHi: siteConfig.taglineHi,
    responseTimeHours: siteConfig.responseTimeHours,
    updatedAt: new Date(),
  };
}

export async function getServiceCategoriesWithServices() {
  return prisma.serviceCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      services: {
        where: { active: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getAllServicesForSelect() {
  return prisma.service.findMany({
    where: { active: true },
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    include: { category: true },
  });
}

export const astrologerPublicSelect = {
  id: true,
  slug: true,
  nameEn: true,
  nameHi: true,
  titleEn: true,
  titleHi: true,
  photo: true,
  photoMime: true,
  calendlyUrl: true,
  hoursEn: true,
  hoursHi: true,
  bioEn: true,
  bioHi: true,
  isTarot: true,
  sortOrder: true,
  active: true,
} as const;

export async function getAstrologers(options?: { tarotOnly?: boolean }) {
  return prisma.astrologer.findMany({
    where: {
      active: true,
      ...(options?.tarotOnly ? { isTarot: true } : {}),
    },
    orderBy: { sortOrder: "asc" },
    select: astrologerPublicSelect,
  });
}

export async function getLeadAstrologers() {
  const people = await getAstrologers();
  return people.filter((person) => person.slug !== "sahil");
}

export async function getPublicConfig() {
  const [settings, categories, astrologers] = await Promise.all([
    getSiteSettings(),
    getServiceCategoriesWithServices(),
    getAstrologers(),
  ]);

  return { settings, categories, astrologers };
}

