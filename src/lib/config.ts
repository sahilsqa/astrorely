import { prisma } from "@/lib/db";
import { astrologerProfiles, serviceCategories } from "@/lib/content";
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

function asBoolean(value: unknown) {
  return value === true || value === 1 || value === "1";
}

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

function normalizeAstrologer(row: {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  titleEn: string;
  titleHi: string;
  photo: string;
  calendlyUrl: string;
  hoursEn?: string | null;
  hoursHi?: string | null;
  bioEn?: string | null;
  bioHi?: string | null;
  isTarot: unknown;
  sortOrder: unknown;
  active: unknown;
}): PublicAstrologer {
  return {
    id: String(row.id),
    slug: String(row.slug),
    nameEn: String(row.nameEn),
    nameHi: String(row.nameHi),
    titleEn: String(row.titleEn),
    titleHi: String(row.titleHi),
    photo: String(row.photo),
    calendlyUrl: String(row.calendlyUrl),
    hoursEn: String(row.hoursEn ?? ""),
    hoursHi: String(row.hoursHi ?? ""),
    bioEn: String(row.bioEn ?? ""),
    bioHi: String(row.bioHi ?? ""),
    isTarot: asBoolean(row.isTarot),
    sortOrder: Number(row.sortOrder) || 0,
    active: asBoolean(row.active),
  };
}

async function queryAstrologers(): Promise<PublicAstrologer[]> {
  try {
    const rows = await prisma.astrologer.findMany({
      orderBy: { sortOrder: "asc" },
      select: astrologerPublicSelect,
    });
    return rows.map(normalizeAstrologer);
  } catch (error) {
    console.error("Prisma astrologer findMany failed, using SQL:", error);
    const rows = await prisma.$queryRaw<
      Array<{
        id: string;
        slug: string;
        nameEn: string;
        nameHi: string;
        titleEn: string;
        titleHi: string;
        photo: string;
        calendlyUrl: string;
        hoursEn: string | null;
        hoursHi: string | null;
        bioEn: string | null;
        bioHi: string | null;
        isTarot: unknown;
        sortOrder: unknown;
        active: unknown;
      }>
    >`
      SELECT id, slug, nameEn, nameHi, titleEn, titleHi, photo, calendlyUrl,
             hoursEn, hoursHi, bioEn, bioHi, isTarot, sortOrder, active
      FROM Astrologer
      ORDER BY sortOrder ASC
    `;
    return rows.map(normalizeAstrologer);
  }
}

export async function getAstrologers(options?: { tarotOnly?: boolean }) {
  try {
    const people = (await queryAstrologers()).filter((person) => person.active);
    return options?.tarotOnly ? people.filter((person) => person.isTarot) : people;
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
