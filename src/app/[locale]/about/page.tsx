import type { Metadata } from "next";
import Image from "next/image";
import { aboutBio } from "@/lib/content";
import { siteConfig, type Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "परिचय" : "About",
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
  const { astrologer } = siteConfig;
  const bio = aboutBio[locale];

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.2em] text-gold-500">
          {isHi ? "आपके ज्योतिषी" : "Your Astrologer"}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
          {isHi ? astrologer.nameHi : astrologer.name}
        </h1>

        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start">
          <div className="mx-auto shrink-0 md:mx-0">
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-gold-500/30 shadow-2xl shadow-gold-500/10">
              <Image
                src={astrologer.photo}
                alt={isHi ? astrologer.nameHi : astrologer.name}
                width={256}
                height={256}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="mt-4 text-center text-sm text-cream-muted md:text-left">
              <p>{astrologer.experienceYears}+ {isHi ? "वर्ष अनुभव" : "years of practice"}</p>
              <p className="mt-1">
                {isHi ? astrologer.languagesHi.join(" · ") : astrologer.languages.join(" · ")}
              </p>
            </div>
          </div>

          <div className="space-y-5 text-cream-muted leading-relaxed">
            {bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="glass-panel mt-16 rounded-xl p-8">
          <h2 className="font-display text-2xl font-semibold text-gold-400">
            {isHi ? "विशेषज्ञता" : "Specializations"}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(isHi
              ? [
                  "जन्म कुंडली विश्लेषण",
                  "विवाह और अष्टकूट मिलान",
                  "करियर और व्यापार मार्गदर्शन",
                  "दशा और गोचर विश्लेषण",
                  "उपाय और gemstone सुझाव",
                  "स्वास्थ्य और पारिवारिक मामले",
                ]
              : [
                  "Birth chart (Kundli) analysis",
                  "Marriage & Ashtakoot matching",
                  "Career & business guidance",
                  "Dasha & transit analysis",
                  "Remedies & gemstone suggestions",
                  "Health & family matters",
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
        </div>
      </div>
    </div>
  );
}
