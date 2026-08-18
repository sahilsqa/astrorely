import "dotenv/config";
import { createPrismaClient } from "../src/lib/db";
import { astrologerProfiles, serviceCategories } from "../src/lib/content";

const prisma = createPrismaClient();

const PLACEHOLDER_CALENDLY = "https://calendly.com/astrorely/consultation";

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      phone: "+919193356165",
      phoneDisplay: "+91 91933 56165",
      whatsapp: "919193356165",
      email: "consult@astrorely.com",
      defaultCalendlyUrl: PLACEHOLDER_CALENDLY,
      upiQrUrl: "/payment-qr.png",
      taglineEn: "Astrology You Can Rely On",
      taglineHi: "ज्योतिष जिस पर भरोसा कर सकते हैं",
      responseTimeHours: 24,
    },
    update: {
      phone: "+919193356165",
      phoneDisplay: "+91 91933 56165",
      whatsapp: "919193356165",
      email: "consult@astrorely.com",
      upiQrUrl: "/payment-qr.png",
    },
  });

  const keepSlugs = new Set<string>();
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
        practitioners: category.practitioners ?? "",
        sortOrder: categoryOrder++,
      },
      update: {
        icon: category.icon,
        titleEn: category.titleEn,
        titleHi: category.titleHi,
        subtitleEn: category.subtitleEn,
        subtitleHi: category.subtitleHi,
        practitioners: category.practitioners ?? "",
        sortOrder: categoryOrder - 1,
      },
    });

    let serviceOrder = 0;
    for (const item of category.items) {
      keepSlugs.add(item.slug);
      await prisma.service.upsert({
        where: { slug: item.slug },
        create: {
          slug: item.slug,
          categoryId: category.id,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          descEn: item.descEn,
          descHi: item.descHi,
          priceInr: item.priceInr,
          practitioners: item.practitioners ?? "",
          sortOrder: serviceOrder++,
          active: true,
        },
        update: {
          categoryId: category.id,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          descEn: item.descEn,
          descHi: item.descHi,
          priceInr: item.priceInr,
          practitioners: item.practitioners ?? "",
          sortOrder: serviceOrder - 1,
          active: true,
        },
      });
    }
  }

  await prisma.service.updateMany({
    where: { slug: { notIn: [...keepSlugs] } },
    data: { active: false },
  });

  const keepAstrologerSlugs = astrologerProfiles.map((profile) => profile.slug);

  for (const astrologer of astrologerProfiles) {
    await prisma.astrologer.upsert({
      where: { slug: astrologer.slug },
      create: astrologer,
      update: astrologer,
    });
  }

  await prisma.astrologer.updateMany({
    where: { slug: { notIn: keepAstrologerSlugs } },
    data: { active: false },
  });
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
