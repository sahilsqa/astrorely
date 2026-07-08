import "dotenv/config";
import { createPrismaClient } from "../src/lib/db";
import { serviceCategories } from "../src/lib/content";

const prisma = createPrismaClient();

const PLACEHOLDER_CALENDLY = "https://calendly.com/astrorely/consultation";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      phone: "+919876543210",
      phoneDisplay: "+91 98765 43210",
      whatsapp: "919876543210",
      email: "contact@astrorely.com",
      defaultCalendlyUrl: PLACEHOLDER_CALENDLY,
      upiQrUrl: "/payment-qr-placeholder.svg",
      taglineEn: "Astrology You Can Rely On",
      taglineHi: "ज्योतिष जिस पर भरोसा कर सकते हैं",
      responseTimeHours: 24,
    },
    update: {},
  });

  let categoryOrder = 0;
  for (const category of serviceCategories) {
    await prisma.serviceCategory.upsert({
      where: { id: category.id },
      create: {
        id: category.id,
        icon: category.icon,
        titleEn: category.titleEn,
        titleHi: category.titleHi,
        subtitleEn: category.subtitleEn,
        subtitleHi: category.subtitleHi,
        sortOrder: categoryOrder++,
      },
      update: {
        icon: category.icon,
        titleEn: category.titleEn,
        titleHi: category.titleHi,
        subtitleEn: category.subtitleEn,
        subtitleHi: category.subtitleHi,
        sortOrder: categoryOrder - 1,
      },
    });

    let serviceOrder = 0;
    for (const item of category.items) {
      const slug = slugify(item.nameEn);
      const defaultPrice = category.id === "gemstone" ? 999 : 799;

      await prisma.service.upsert({
        where: { slug },
        create: {
          slug,
          categoryId: category.id,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          descEn: item.descEn,
          descHi: item.descHi,
          priceInr: defaultPrice,
          sortOrder: serviceOrder++,
          active: true,
        },
        update: {
          categoryId: category.id,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          descEn: item.descEn,
          descHi: item.descHi,
          sortOrder: serviceOrder - 1,
        },
      });
    }
  }

  const astrologers = [
    {
      slug: "naveen",
      nameEn: "Astro Naveen",
      nameHi: "एस्ट्रो नवीन",
      titleEn: "Vedic Astrologer & Tarot Reader",
      titleHi: "वैदिक ज्योतिषी और टैरो विशेषज्ञ",
      photo: "/astrologer-placeholder.svg",
      calendlyUrl: "https://calendly.com/astro-naveen/tarot-reading",
      isTarot: true,
      sortOrder: 0,
    },
    {
      slug: "niishuu",
      nameEn: "Astro Niishuu",
      nameHi: "एस्ट्रो नीशू",
      titleEn: "Tarot Reader",
      titleHi: "टैरो विशेषज्ञ",
      photo: "/astrologer-placeholder.svg",
      calendlyUrl: "https://calendly.com/astro-niishuu/tarot-reading",
      isTarot: true,
      sortOrder: 1,
    },
    {
      slug: "nitin",
      nameEn: "Astro Nitin",
      nameHi: "एस्ट्रो नितिन",
      titleEn: "Tarot Reader",
      titleHi: "टैरो विशेषज्ञ",
      photo: "/astrologer-placeholder.svg",
      calendlyUrl: "https://calendly.com/astro-nitin/tarot-reading",
      isTarot: true,
      sortOrder: 2,
    },
  ];

  for (const astrologer of astrologers) {
    await prisma.astrologer.upsert({
      where: { slug: astrologer.slug },
      create: astrologer,
      update: astrologer,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
