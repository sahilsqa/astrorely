import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button, CallButton, WhatsAppButton } from "@/components/Button";
import { ZodiacWheel } from "@/components/ZodiacWheel";
import {
  astrologyExplainer,
  howItWorks,
  schedule,
  serviceCategories,
} from "@/lib/content";
import { localePath } from "@/lib/i18n";
import { siteConfig, type Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === "hi";
  return {
    title: isHi ? siteConfig.taglineHi : siteConfig.tagline,
    description: isHi
      ? "फ़ोन और WhatsApp पर व्यक्तिगत वैदिक ज्योतिष परामर्श।"
      : "Astrology you can rely on. Personal Vedic consultations by phone and WhatsApp.",
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";
  const { astrologer } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-gold-500">
              {isHi ? "वैदिक ज्योतिष · Jyotish Shastra" : "Vedic Astrology · Jyotish Shastra"}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {isHi ? (
                <>
                  <span className="gold-gradient-text">ज्योतिष</span> जिस पर
                  <br />
                  भरोसा कर सकते हैं
                </>
              ) : (
                <>
                  Astrology you
                  <br />
                  <span className="gold-gradient-text">can rely on</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream-muted">
              {isHi
                ? "ग्रहों, नक्षत्रों और आपकी जन्म कुंडली के माध्यम से करियर, विवाह, स्वास्थ्य और जीवन के महत्वपूर्ण निर्णयों के लिए स्पष्ट मार्गदर्शन।"
                : "Clear guidance on career, marriage, health, and life's turning points — through the planets, nakshatras, and your birth chart."}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CallButton locale={locale} />
              <WhatsAppButton locale={locale} />
              <Button href={localePath(locale, "/contact")} variant="ghost">
                {isHi ? "संदेश भेजें →" : "Send a message →"}
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <ZodiacWheel className="absolute h-72 w-72 opacity-40 sm:h-96 sm:w-96" />
            <div className="glass-panel relative rounded-2xl p-8 text-center">
              <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-gold-500/40 bg-cosmic-800">
                <Image
                  src={astrologer.photo}
                  alt={isHi ? astrologer.nameHi : astrologer.name}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-display text-2xl font-semibold text-gold-400">
                {isHi ? astrologer.nameHi : astrologer.name}
              </p>
              <p className="mt-1 text-sm text-cream-muted">
                {isHi ? astrologer.titleHi : astrologer.title}
              </p>
              <p className="mt-3 text-sm text-cream-muted">
                {astrologer.experienceYears}+ {isHi ? "वर्ष अनुभव" : "years experience"}
                {" · "}
                {isHi ? astrologer.languagesHi.join(", ") : astrologer.languages.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How astrology works */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="divider-ornament mb-4 text-sm uppercase tracking-widest">
            <span>{isHi ? "ज्योतिष कैसे काम करता है" : "The Science of Jyotish"}</span>
          </div>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            {isHi ? astrologyExplainer.titleHi : astrologyExplainer.titleEn}
          </h2>
          <p className="mt-4 max-w-3xl text-cream-muted leading-relaxed">
            {isHi ? astrologyExplainer.introHi : astrologyExplainer.introEn}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {astrologyExplainer.points.map((point, i) => (
              <div key={i} className="glass-panel rounded-xl p-6">
                <span className="text-2xl text-gold-400" aria-hidden>
                  {["☉", "☽", "♄"][i]}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-cream">
                  {isHi ? point.labelHi : point.labelEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                  {isHi ? point.descHi : point.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold">
              {isHi ? "हमारी सेवाएँ" : "Our Services"}
            </h2>
            <Link
              href={localePath(locale, "/services")}
              className="text-sm text-gold-400 hover:underline"
            >
              {isHi ? "सभी सेवाएँ देखें →" : "View all services →"}
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {serviceCategories.map((cat) => (
              <div
                key={cat.id}
                className="glass-panel group rounded-xl p-6 transition-colors hover:border-gold-500/40"
              >
                <ServiceIcon type={cat.icon} />
                <h3 className="mt-4 font-display text-xl font-medium">
                  {isHi ? cat.titleHi : cat.titleEn}
                </h3>
                <p className="mt-1 text-sm text-gold-500/80">
                  {isHi ? cat.subtitleHi : cat.subtitleEn}
                </p>
                <ul className="mt-4 space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item.nameEn}
                      className="flex items-start gap-2 text-sm text-cream-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500/60" />
                      {isHi ? item.nameHi : item.nameEn}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule preview */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">
            {isHi ? "उपलब्ध समय" : "Consultation Hours"}
          </h2>
          <p className="mt-2 text-cream-muted">
            {isHi ? "सभी समय IST (भारतीय मानक समय) में" : "All times in IST (Indian Standard Time)"}
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-gold-500/20 text-gold-500">
                  <th className="pb-3 pr-4 font-medium">{isHi ? "दिन" : "Day"}</th>
                  <th className="pb-3 pr-4 font-medium">{isHi ? "समय" : "Hours"}</th>
                  <th className="pb-3 font-medium">{isHi ? "प्रकार" : "Type"}</th>
                </tr>
              </thead>
              <tbody className="text-cream-muted">
                {schedule.map((row, i) => (
                  <tr key={i} className="border-b border-gold-500/10">
                    <td className="py-3 pr-4">{isHi ? row.daysHi : row.daysEn}</td>
                    <td className="py-3 pr-4">{isHi ? row.hoursHi : row.hoursEn}</td>
                    <td className="py-3">{isHi ? row.typesHi : row.typesEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link
            href={localePath(locale, "/consult")}
            className="mt-6 inline-block text-sm text-gold-400 hover:underline"
          >
            {isHi ? "मूल्य और बुकिंग विवरण →" : "View pricing & booking details →"}
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold">
            {isHi ? "कैसे शुरू करें" : "How It Works"}
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {howItWorks.map((step) => (
              <div key={step.step} className="relative">
                <span className="font-display text-5xl font-bold text-gold-500/20">
                  {step.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium">
                  {isHi ? step.titleHi : step.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                  {isHi ? step.descHi : step.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6">
        <div className="glass-panel mx-auto max-w-4xl rounded-2xl p-10 text-center">
          <h2 className="font-display text-3xl font-semibold">
            {isHi ? "अपना परामर्श बुक करें" : "Book Your Consultation"}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-cream-muted">
            {isHi
              ? `कॉल करें ${siteConfig.phoneDisplay}, WhatsApp करें, या संपर्क फ़ॉर्म भरें। ${siteConfig.responseTimeHours} घंटे के भीतर उत्तर।`
              : `Call ${siteConfig.phoneDisplay}, WhatsApp us, or fill the contact form. We reply within ${siteConfig.responseTimeHours} hours.`}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CallButton locale={locale} />
            <WhatsAppButton locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceIcon({ type }: { type: string }) {
  const symbols: Record<string, string> = {
    career: "♄",
    marriage: "♀",
    healing: "☽",
    diagnostic: "☿",
    gemstone: "◆",
    health: "☽",
    general: "☉",
  };
  return (
    <span
      className="font-display text-4xl text-gold-400/90"
      aria-hidden
    >
      {symbols[type] || "✦"}
    </span>
  );
}
