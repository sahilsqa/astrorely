-- AlterTable
ALTER TABLE "Astrologer" ADD COLUMN "hoursEn" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Astrologer" ADD COLUMN "hoursHi" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Astrologer" ADD COLUMN "bioEn" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Astrologer" ADD COLUMN "bioHi" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Service" ADD COLUMN "practitioners" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "ServiceCategory" ADD COLUMN "practitioners" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Inquiry" ADD COLUMN "astrologerName" TEXT NOT NULL DEFAULT '';

-- Update contact details and payment QR
UPDATE "SiteSettings"
SET
  "phone" = '+919193356165',
  "phoneDisplay" = '+91 91933 56165',
  "whatsapp" = '919193356165',
  "email" = 'consult@astrorely.com',
  "upiQrUrl" = '/payment-qr.png';
