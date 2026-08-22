-- AlterTable
ALTER TABLE "Astrologer" ADD COLUMN "photoMime" TEXT NOT NULL DEFAULT 'image/jpeg';
ALTER TABLE "Astrologer" ADD COLUMN "photoData" BLOB;
