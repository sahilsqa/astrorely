import type { Metadata } from "next";
import Link from "next/link";
import { Button, CallButton, WhatsAppButton } from "@/components/Button";
import { ZodiacWheel } from "@/components/ZodiacWheel";
import { AstrologerCard } from "@/components/AstrologerCard";
import { astrologyExplainer, howItWorks, serviceCategories } from "@/lib/content";
import { getAstrologers } from "@/lib/config";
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
  const astrologers = (await getAstrologers()).filter((person) => person.slug !== "sahil");

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-eyebrow mb-4">
              {isHi ? "वैदिक ज्योतिष · Jyotish Shastra" : "Vedic Astrology · Jyotish Shastra"}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl lg:text-6xl">
              {isHi ? (
                <>
                  ज्योतिष जिस पर
                  <br />
                  भरोसा कर सकते हैं
                </>
              ) : (
                <>
                  Astrology you
                  <br />
                  can rely on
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
              <p className="font-display text-2xl font-semibold text-cream">
                {isHi ? "एस्ट्रो नवीन, नीशू और नितिन" : "Astro Naviin, Niishuu & Nitin"}
              </p>
              <p className="mt-1 text-sm text-cream-muted">
                {isHi ? "AstroRely के मुख्य ज्योतिषी" : "Lead Astrologers at AstroRely"}
              </p>
              <p className="mt-3 text-sm text-cream-muted">
                {isHi ? siteConfig.languagesHi.join(" · ") : siteConfig.languages.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="divider-ornament mb-4 text-sm uppercase tracking-widest">
            <span>{isHi ? "ज्योतिष कैसे काम करता है" : "The Science of Jyotish"}</span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-cream sm:text-4xl">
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

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold text-cream">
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
            {serviceCategories
              .filter((cat) => cat.id !== "tarot")
              .map((cat) => (
              <div
                key={cat.id}
                className="glass-panel group rounded-xl p-6 transition-colors hover:border-gold-500/40"
              >
                <ServiceIcon type={cat.icon} />
                <h3 className="mt-4 font-display text-xl font-medium text-cream">
                  {isHi ? cat.titleHi : cat.titleEn}
                </h3>
                <p className="text-subheading mt-1 text-sm">
                  {isHi ? cat.subtitleHi : cat.subtitleEn}
                </p>
                {cat.practitioners ? (
                  <p className="mt-2 text-xs text-gold-400">{cat.practitioners}</p>
                ) : null}
                <ul className="mt-4 space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item.slug}
                      className="flex items-start gap-2 text-sm text-cream-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500/60" />
                      <span>
                        {isHi ? item.nameHi : item.nameEn}
                        {item.practitioners ? (
                          <span className="block text-xs text-gold-400/80">{item.practitioners}</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold text-cream">
            {isHi ? "हमारे ज्योतिषी" : "Our Astrologers"}
          </h2>
          <p className="mt-2 text-cream-muted">
            {isHi
              ? "ज्योतिषी चुनें और कैलेंडर या WhatsApp से बुक करें। समय IST में हैं।"
              : "Choose an astrologer and book on the calendar or WhatsApp. Hours are in IST."}
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {astrologers.map((astrologer) => (
              <AstrologerCard key={astrologer.id} astrologer={astrologer} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold text-cream">
            {isHi ? "कैसे शुरू करें" : "How It Works"}
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {howItWorks.map((step) => (
              <div key={step.step} className="relative">
                <span className="font-display text-5xl font-bold text-gold-500/20">
                  {step.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium text-cream">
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

      <section className="px-4 py-20 sm:px-6">
        <div className="glass-panel mx-auto max-w-4xl rounded-2xl p-10 text-center">
          <h2 className="font-display text-3xl font-semibold text-cream">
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
    alignment: "♃",
    marriage: "♀",
    healing: "☽",
    diagnostic: "☿",
    gemstone: "◆",
    health: "☽",
    general: "☉",
  };
  return (
    <span className="font-display text-4xl text-gold-400/90" aria-hidden>
      {symbols[type] || "✦"}
    </span>
  );
}
