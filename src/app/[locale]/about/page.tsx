import type { Metadata } from "next";
import { aboutIntro, isLeadAstrologer } from "@/lib/content";
import { getAstrologers } from "@/lib/config";
import { AstrologerCard } from "@/components/AstrologerCard";
import { siteConfig, type Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "ज्योतिषी" : "Astrologers",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";
  const intro = aboutIntro[locale];
  const astrologers = (await getAstrologers()).filter((person) =>
    isLeadAstrologer(person.slug)
  );

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-eyebrow">
          {isHi ? "आपके ज्योतिषी" : "Your astrologers"}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isHi
            ? "एस्ट्रो नवीन, एस्ट्रो नीशू और एस्ट्रो नितिन से मिलें"
            : "Meet Astro Naveen, Astro Niishuu & Astro Nitin"}
        </h1>
        <p className="mt-3 text-lg text-gold-400">
          {isHi ? "AstroRely के मुख्य ज्योतिषी" : "Lead astrologers at AstroRely"}
        </p>

        <div className="mt-10 space-y-5 text-cream-muted leading-relaxed">
          {intro.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {astrologers.map((astrologer) => (
            <AstrologerCard
              key={astrologer.id}
              astrologer={astrologer}
              locale={locale}
              featured={astrologer.slug === "naveen"}
            />
          ))}
        </div>

        <div className="glass-panel mt-16 rounded-xl p-8">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "विशेषज्ञता" : "Specializations"}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(isHi
              ? [
                  "विवाह और कुंडली मिलान",
                  "संतान और परिवार नियोजन",
                  "करियर और व्यापार मार्गदर्शन",
                  "नौकरी और करियर परिवर्तन",
                  "भावनात्मक स्वास्थ्य",
                  "रत्न सलाह और टैरो",
                ]
              : [
                  "Marriage & kundali matchmaking",
                  "Children & family planning",
                  "Career & business guidance",
                  "Job and career transitions",
                  "Emotional wellness",
                  "Gemstone advisory & tarot",
                ]
            ).map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-cream-muted">
                <span className="text-gold-500" aria-hidden>
                  ✦
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream-muted">
            {isHi ? siteConfig.languagesHi.join(" · ") : siteConfig.languages.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}
