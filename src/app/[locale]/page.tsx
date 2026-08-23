import type { Metadata } from "next";
import Link from "next/link";
import { Button, CallButton, WhatsAppButton } from "@/components/Button";
import { ZodiacWheel } from "@/components/ZodiacWheel";
import { AstrologerCard } from "@/components/AstrologerCard";
import { AstrologerPhoto } from "@/components/AstrologerPhoto";
import { PractitionerChips } from "@/components/PractitionerChips";
import { ServiceIcon } from "@/components/ServiceIcon";
import { astrologyExplainer, howItWorks, isLeadAstrologer, serviceCategories } from "@/lib/content";
import { getAstrologers } from "@/lib/config";
import { localePath } from "@/lib/i18n";
import { siteConfig, type Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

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
  const astrologers = (await getAstrologers()).filter((person) =>
    isLeadAstrologer(person.slug)
  );

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="text-eyebrow mb-2 sm:mb-3">
              {isHi ? "वैदिक ज्योतिष · Jyotish Shastra" : "Vedic Astrology · Jyotish Shastra"}
            </p>
            <h1 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-5xl lg:text-6xl">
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
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-cream-muted sm:mx-0 sm:mt-4 sm:text-lg">
              {isHi
                ? "नवीन, नीशू और नितिन के साथ कुंडली, विवाह, करियर और टैरो पर स्पष्ट मार्गदर्शन।"
                : "Clear guidance on kundli, marriage, career, and tarot — with Naveen, Niishuu, and Nitin."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-6 sm:justify-start sm:gap-4">
              <Button href={localePath(locale, "/services")}>
                {isHi ? "सेवाएँ देखें" : "Explore services"}
              </Button>
              <Button href={localePath(locale, "/about")} variant="secondary">
                {isHi ? "ज्योतिषी देखें" : "Meet the astrologers"}
              </Button>
              <CallButton locale={locale} />
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-sm items-center justify-center py-6 sm:py-2">
            <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center">
              <ZodiacWheel className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px] opacity-80" />
            </div>
            <div className="glass-panel relative z-10 w-full max-w-[310px] rounded-2xl p-5 text-center shadow-2xl shadow-gold-500/10 transition-transform duration-300 hover:scale-[1.01] sm:max-w-sm sm:p-7">
              <p className="font-display text-xl font-semibold text-cream sm:text-2xl">
                {isHi ? "एस्ट्रो नवीन, नीशू और नितिन" : "Astro Naveen, Niishuu & Nitin"}
              </p>
              <p className="mt-1 text-xs text-cream-muted sm:text-sm">
                {isHi ? "AstroRely के मुख्य ज्योतिषी" : "Lead astrologers at AstroRely"}
              </p>
              <div className="mt-4 flex items-end justify-center sm:mt-5">
                {["nishu", "naveen", "nitin"].map((slug) => {
                  const person = astrologers.find((entry) => entry.slug === slug);
                  if (!person) return null;
                  const isLead = slug === "naveen";
                  return (
                    <Link
                      key={person.slug}
                      href={localePath(locale, `/astrologers/${person.slug}`)}
                      className={`relative overflow-hidden rounded-full border-2 border-gold-500/40 bg-cosmic-800 transition-all duration-200 hover:border-gold-400 hover:scale-105 ${
                        isLead
                          ? "z-10 h-20 w-20 -mx-1 sm:h-28 sm:w-28 shadow-lg"
                          : "h-14 w-14 sm:h-20 sm:w-20"
                      }`}
                      title={isHi ? person.nameHi : person.nameEn}
                    >
                      <AstrologerPhoto
                        src={person.photo}
                        alt={isHi ? person.nameHi : person.nameEn}
                        width={isLead ? 112 : 80}
                        height={isLead ? 112 : 80}
                        className="h-full w-full object-cover object-top"
                      />
                    </Link>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-cream-muted sm:mt-4 sm:text-sm">
                {isHi ? siteConfig.languagesHi.join(" · ") : siteConfig.languages.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-eyebrow">{isHi ? "टीम" : "The team"}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-cream">
                {isHi ? "हमारे ज्योतिषी" : "Meet our astrologers"}
              </h2>
              <p className="mt-2 text-cream-muted">
                {isHi
                  ? "फोटो, समय और विशेषज्ञता देखें — फिर सीधे बुक करें।"
                  : "See photos, daily hours, and who to book for each service."}
              </p>
            </div>
            <Link
              href={localePath(locale, "/about")}
              className="text-sm text-gold-400 hover:underline"
            >
              {isHi ? "पूरी टीम →" : "View full team →"}
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {astrologers.map((astrologer) => (
              <AstrologerCard
                key={astrologer.id}
                astrologer={astrologer}
                locale={locale}
                featured={astrologer.slug === "naveen"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-eyebrow">{isHi ? "सेवाएँ" : "Services"}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-cream">
                {isHi ? "हम क्या देते हैं" : "What we offer"}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/services")}
              className="text-sm text-gold-400 hover:underline"
            >
              {isHi ? "सभी सेवाएँ देखें →" : "View all services →"}
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat) => (
              <article
                key={cat.id}
                className="glass-panel rounded-xl p-6 transition-colors hover:border-gold-500/40"
              >
                <ServiceIcon type={cat.icon} />
                <h3 className="mt-4 font-display text-xl font-medium text-cream">
                  {isHi ? cat.titleHi : cat.titleEn}
                </h3>
                <p className="text-subheading mt-1 text-sm">
                  {isHi ? cat.subtitleHi : cat.subtitleEn}
                </p>
                <PractitionerChips value={cat.practitioners} locale={locale} />
                <ul className="mt-4 space-y-2">
                  {cat.items.slice(0, 3).map((item) => (
                    <li
                      key={item.slug}
                      className="flex items-start gap-2 text-sm text-cream-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500/60" />
                      {isHi ? item.nameHi : item.nameEn}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`${localePath(locale, "/services")}#${cat.id}`}
                  className="mt-5 inline-block text-sm text-gold-400 hover:underline"
                >
                  {isHi ? "और देखें →" : "Explore →"}
                </Link>
              </article>
            ))}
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
