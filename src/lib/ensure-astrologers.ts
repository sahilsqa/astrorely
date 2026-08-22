import { astrologerProfiles } from "@/lib/content";
import { prisma } from "@/lib/db";

export type CatalogAstrologer = {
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

function emptyIfBlank(value: string | null | undefined) {
  return !value || String(value).trim() === "";
}

async function addColumn(sql: string) {
  try {
    await prisma.$executeRawUnsafe(sql);
  } catch {
    // Column already exists.
  }
}

export async function ensureAstrologerColumns() {
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "hoursEn" TEXT NOT NULL DEFAULT ''`);
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "hoursHi" TEXT NOT NULL DEFAULT ''`);
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "bioEn" TEXT NOT NULL DEFAULT ''`);
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "bioHi" TEXT NOT NULL DEFAULT ''`);
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "photoMime" TEXT NOT NULL DEFAULT 'image/jpeg'`);
  await addColumn(`ALTER TABLE "Astrologer" ADD COLUMN "photoData" BLOB`);
}

function asBoolean(value: unknown) {
  return value === true || value === 1 || value === "1" || value === 1n || Number(value) === 1;
}

function normalizeAstrologer(row: Record<string, unknown>): CatalogAstrologer {
  return {
    id: String(row.id),
    slug: String(row.slug),
    nameEn: String(row.nameEn ?? ""),
    nameHi: String(row.nameHi ?? ""),
    titleEn: String(row.titleEn ?? ""),
    titleHi: String(row.titleHi ?? ""),
    photo: String(row.photo ?? ""),
    calendlyUrl: String(row.calendlyUrl ?? ""),
    hoursEn: String(row.hoursEn ?? ""),
    hoursHi: String(row.hoursHi ?? ""),
    bioEn: String(row.bioEn ?? ""),
    bioHi: String(row.bioHi ?? ""),
    isTarot: asBoolean(row.isTarot),
    sortOrder: Number(row.sortOrder) || 0,
    active: row.active === undefined ? true : asBoolean(row.active),
  };
}

function catalogAsAstrologers(): CatalogAstrologer[] {
  return astrologerProfiles.map((profile) => ({
    id: profile.slug,
    ...profile,
    active: true,
  }));
}

export async function listAstrologersFromDb(): Promise<CatalogAstrologer[]> {
  try {
    const rows = await prisma.$queryRawUnsafe<Array<Record<string, unknown>>>(
      `SELECT id, slug, nameEn, nameHi, titleEn, titleHi, photo, calendlyUrl,
              hoursEn, hoursHi, bioEn, bioHi, isTarot, sortOrder, active
       FROM "Astrologer"
       ORDER BY sortOrder ASC`
    );
    return rows.map(normalizeAstrologer);
  } catch (error) {
    console.error("Full astrologer select failed, retrying without hours/bio:", error);
    const rows = await prisma.$queryRawUnsafe<Array<Record<string, unknown>>>(
      `SELECT id, slug, nameEn, nameHi, titleEn, titleHi, photo, calendlyUrl,
              isTarot, sortOrder, active
       FROM "Astrologer"
       ORDER BY sortOrder ASC`
    );
    return rows.map(normalizeAstrologer);
  }
}

async function upsertCatalogProfiles() {
  for (const profile of astrologerProfiles) {
    const values = [
      profile.slug,
      profile.slug,
      profile.nameEn,
      profile.nameHi,
      profile.titleEn,
      profile.titleHi,
      profile.photo,
      profile.calendlyUrl,
      profile.hoursEn,
      profile.hoursHi,
      profile.bioEn,
      profile.bioHi,
      profile.isTarot ? 1 : 0,
      profile.sortOrder,
      1,
    ];

    try {
      await prisma.$executeRawUnsafe(
        `INSERT INTO "Astrologer" (
          id, slug, nameEn, nameHi, titleEn, titleHi, photo, calendlyUrl,
          hoursEn, hoursHi, bioEn, bioHi, isTarot, sortOrder, active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(slug) DO UPDATE SET
          nameEn = CASE WHEN TRIM("Astrologer"."nameEn") = '' THEN excluded.nameEn ELSE "Astrologer"."nameEn" END,
          nameHi = CASE WHEN TRIM("Astrologer"."nameHi") = '' THEN excluded.nameHi ELSE "Astrologer"."nameHi" END,
          titleEn = CASE WHEN TRIM("Astrologer"."titleEn") = '' THEN excluded.titleEn ELSE "Astrologer"."titleEn" END,
          titleHi = CASE WHEN TRIM("Astrologer"."titleHi") = '' THEN excluded.titleHi ELSE "Astrologer"."titleHi" END,
          hoursEn = CASE WHEN TRIM(IFNULL("Astrologer"."hoursEn", '')) = '' THEN excluded.hoursEn ELSE "Astrologer"."hoursEn" END,
          hoursHi = CASE WHEN TRIM(IFNULL("Astrologer"."hoursHi", '')) = '' THEN excluded.hoursHi ELSE "Astrologer"."hoursHi" END,
          bioEn = CASE WHEN TRIM(IFNULL("Astrologer"."bioEn", '')) = '' THEN excluded.bioEn ELSE "Astrologer"."bioEn" END,
          bioHi = CASE WHEN TRIM(IFNULL("Astrologer"."bioHi", '')) = '' THEN excluded.bioHi ELSE "Astrologer"."bioHi" END,
          photo = CASE
            WHEN "Astrologer"."photo" LIKE '/api/media/%' THEN "Astrologer"."photo"
            ELSE excluded.photo
          END,
          calendlyUrl = CASE WHEN TRIM("Astrologer"."calendlyUrl") = '' THEN excluded.calendlyUrl ELSE "Astrologer"."calendlyUrl" END,
          isTarot = excluded.isTarot,
          sortOrder = excluded.sortOrder,
          active = 1`,
        ...values
      );
    } catch (error) {
      console.error(`Catalog upsert failed for ${profile.slug}, trying insert or ignore:`, error);
      try {
        await prisma.$executeRawUnsafe(
          `INSERT OR IGNORE INTO "Astrologer" (
            id, slug, nameEn, nameHi, titleEn, titleHi, photo, calendlyUrl,
            hoursEn, hoursHi, bioEn, bioHi, isTarot, sortOrder, active
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ...values
        );
      } catch (insertError) {
        console.error(`Catalog insert failed for ${profile.slug}:`, insertError);
      }
    }
  }
}

export function fillEmptyCatalogFields(people: CatalogAstrologer[]): CatalogAstrologer[] {
  const bySlug = new Map(astrologerProfiles.map((profile) => [profile.slug, profile]));
  return people.map((person) => {
    const catalog = bySlug.get(person.slug);
    if (!catalog) return person;
    return {
      ...person,
      nameEn: emptyIfBlank(person.nameEn) ? catalog.nameEn : person.nameEn,
      nameHi: emptyIfBlank(person.nameHi) ? catalog.nameHi : person.nameHi,
      titleEn: emptyIfBlank(person.titleEn) ? catalog.titleEn : person.titleEn,
      titleHi: emptyIfBlank(person.titleHi) ? catalog.titleHi : person.titleHi,
      hoursEn: emptyIfBlank(person.hoursEn) ? catalog.hoursEn : person.hoursEn,
      hoursHi: emptyIfBlank(person.hoursHi) ? catalog.hoursHi : person.hoursHi,
      bioEn: emptyIfBlank(person.bioEn) ? catalog.bioEn : person.bioEn,
      bioHi: emptyIfBlank(person.bioHi) ? catalog.bioHi : person.bioHi,
      photo: emptyIfBlank(person.photo) ? catalog.photo : person.photo,
    };
  });
}

export async function ensureAstrologersCatalog(): Promise<CatalogAstrologer[]> {
  await ensureAstrologerColumns();
  try {
    await upsertCatalogProfiles();
  } catch (error) {
    console.error("Catalog upsert failed:", error);
  }

  try {
    const people = fillEmptyCatalogFields(await listAstrologersFromDb());
    if (people.length > 0) return people;
  } catch (error) {
    console.error("Catalog list failed:", error);
  }

  return catalogAsAstrologers();
}
