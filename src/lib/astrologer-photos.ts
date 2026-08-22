import { prisma } from "@/lib/db";

export async function ensureAstrologerPhotoColumns() {
  try {
    await prisma.$executeRawUnsafe(
      `ALTER TABLE "Astrologer" ADD COLUMN "photoMime" TEXT NOT NULL DEFAULT 'image/jpeg'`
    );
  } catch {
    // Column already exists.
  }

  try {
    await prisma.$executeRawUnsafe(`ALTER TABLE "Astrologer" ADD COLUMN "photoData" BLOB`);
  } catch {
    // Column already exists.
  }
}

export async function saveAstrologerPhoto(slug: string, mime: string, data: Uint8Array, photoUrl: string) {
  await ensureAstrologerPhotoColumns();
  await prisma.$executeRaw`
    UPDATE "Astrologer"
    SET photo = ${photoUrl},
        photoMime = ${mime},
        photoData = ${data}
    WHERE slug = ${slug}
  `;
}

export async function readAstrologerPhoto(slug: string) {
  const rows = await prisma.$queryRaw<
    Array<{ photoData: Uint8Array | Buffer | null; photoMime: string | null }>
  >`
    SELECT photoData, photoMime
    FROM "Astrologer"
    WHERE slug = ${slug}
    LIMIT 1
  `;

  return rows[0] ?? null;
}
