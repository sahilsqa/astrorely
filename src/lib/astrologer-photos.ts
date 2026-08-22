import { prisma } from "@/lib/db";
import { ensureAstrologerColumns } from "@/lib/ensure-astrologers";

export async function saveAstrologerPhoto(slug: string, mime: string, data: Uint8Array, photoUrl: string) {
  await ensureAstrologerColumns();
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
