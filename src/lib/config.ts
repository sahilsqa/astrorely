import { prisma } from "@/lib/db";
import { astrologerProfiles, serviceCategories } from "@/lib/content";
import {
  ensureAstrologersCatalog,
  fillEmptyCatalogFields,
  listAstrologersFromDb,
} from "@/lib/ensure-astrologers";
import { siteConfig } from "@/lib/site-config";

export type PublicAstrologer = {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  titleEn: string;
  titleHi: string;
  photo: string;
  calendlyUrl: string;
  hoursEn: string;
  hoursHi: string;
  bioEn: string;
  bioHi: string;
  isTarot: boolean;
  sortOrder: number;
  active: boolean;
};

const fallbackSettings = {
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

function fallbackAstrologers(options?: { tarotOnly?: boolean }): PublicAstrologer[] {
  return astrologerProfiles
    .filter((profile) => (options?.tarotOnly ? profile.isTarot : true))
    .map((profile) => ({
      id: profile.slug,
      ...profile,
      active: true,
    }));
}

function fallbackServiceCategories() {
  return serviceCategories.map((category, categoryIndex) => ({
    id: category.id,
    icon: category.icon,
    titleEn: category.titleEn,
    titleHi: category.titleHi,
    subtitleEn: category.subtitleEn,
    subtitleHi: category.subtitleHi,
    practitioners: category.practitioners ?? "",
    sortOrder: categoryIndex,
    services: category.items.map((item, itemIndex) => ({
      id: item.slug,
      slug: item.slug,
      categoryId: category.id,
      nameEn: item.nameEn,
      nameHi: item.nameHi,
      descEn: item.descEn,
      descHi: item.descHi,
      priceInr: item.priceInr,
      practitioners: item.practitioners ?? "",
      sortOrder: itemIndex,
      active: true,
    })),
  }));
}

export async function getSiteSettings() {
  return prisma.siteSettings.findUnique({ where: { id: "default" } });
}

export async function getSiteSettingsWithFallback() {
  try {
    const settings = await getSiteSettings();
    if (settings) return settings;
  } catch (error) {
    console.error("Site settings query failed, using fallback:", error);
  }

  return fallbackSettings;
}

export async function getServiceCategoriesWithServices() {
  try {
    return await prisma.serviceCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        services: {
          where: { active: true },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  } catch (error) {
    console.error("Service catalog query failed, using fallback:", error);
    return fallbackServiceCategories();
  }
}

export async function getAllServicesForSelect() {
  try {
    return await prisma.service.findMany({
      where: { active: true },
      orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }],
      include: { category: true },
    });
  } catch (error) {
    console.error("Service list query failed, using fallback:", error);
    return fallbackServiceCategories().flatMap((category) =>
      category.services.map((service) => ({
        ...service,
        category: {
          id: category.id,
          icon: category.icon,
          titleEn: category.titleEn,
          titleHi: category.titleHi,
          subtitleEn: category.subtitleEn,
          subtitleHi: category.subtitleHi,
          practitioners: category.practitioners,
          sortOrder: category.sortOrder,
        },
      }))
    );
  }
}

export const astrologerPublicSelect = {
  id: true,
  slug: true,
  nameEn: true,
  nameHi: true,
  titleEn: true,
  titleHi: true,
  photo: true,
  calendlyUrl: true,
  hoursEn: true,
  hoursHi: true,
  bioEn: true,
  bioHi: true,
  isTarot: true,
  sortOrder: true,
  active: true,
} as const;

export async function listAllAstrologers(): Promise<PublicAstrologer[]> {
  return fillEmptyCatalogFields(await listAstrologersFromDb());
}

export async function getAstrologers(options?: { tarotOnly?: boolean }) {
  try {
    const people = (await ensureAstrologersCatalog()).filter((person) => person.active);
    const filled = fillEmptyCatalogFields(people);
    return options?.tarotOnly ? filled.filter((person) => person.isTarot) : filled;
  } catch (error) {
    console.error("Astrologer query failed, using catalog fallback:", error);
    return fallbackAstrologers(options);
  }
}

export async function getLeadAstrologers() {
  const people = await getAstrologers();
  return people.filter((person) => person.slug !== "sahil");
}

export async function getPublicConfig() {
  const [settings, categories, astrologers] = await Promise.all([
    getSiteSettingsWithFallback(),
    getServiceCategoriesWithServices(),
    getAstrologers(),
  ]);

  return { settings, categories, astrologers };
}
