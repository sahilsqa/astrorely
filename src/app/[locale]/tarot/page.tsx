import type { Metadata } from "next";
import Image from "next/image";
import { CalendlyButton } from "@/components/CalendlyButton";
import { getAstrologers, getSiteSettingsWithFallback } from "@/lib/config";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "टैरो" : "Tarot",
    description:
      locale === "hi"
        ? "Astro Naveen, Niishuu और Nitin के साथ टैरो रीडिंग बुक करें।"
        : "Book a tarot reading with Astro Naveen, Niishuu, or Nitin.",
  };
}

export default async function TarotPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";

  const [astrologers, settings] = await Promise.all([
    getAstrologers({ tarotOnly: true }),
    getSiteSettingsWithFallback(),
  ]);

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-eyebrow">{isHi ? "AstroRely · टैरो" : "AstroRely · Tarot"}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isHi ? "टैरो रीडिंग" : "Tarot Readings"}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-cream-muted">
          {isHi
            ? "हमारे टैरो विशेषज्ञों के साथ सीधे Calendly पर सत्र बुक करें। सभी सत्र Google Meet पर होते हैं।"
            : "Book a session directly on Calendly with our tarot readers. All sessions are held on Google Meet."}
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {astrologers.map((astrologer) => (
            <article key={astrologer.id} className="glass-panel rounded-2xl p-6 text-center">
              <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border border-gold-500/20 bg-cosmic-900">
                <Image
                  src={astrologer.photo}
                  alt={isHi ? astrologer.nameHi : astrologer.nameEn}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-cream">
                {isHi ? astrologer.nameHi : astrologer.nameEn}
              </h2>
              <p className="mt-1 text-sm text-gold-400">
                {isHi ? astrologer.titleHi : astrologer.titleEn}
              </p>
              <div className="mt-6">
                <CalendlyButton
                  url={astrologer.calendlyUrl}
                  label={isHi ? "बुक करें" : "Book Now"}
                  className="w-full"
                />
              </div>
            </article>
          ))}
        </div>

        {astrologers.length === 0 && (
          <p className="mt-8 text-cream-muted">
            {isHi ? "टैरो रीडर जल्द उपलब्ध होंगे।" : "Tarot readers will be available soon."}
          </p>
        )}

        <div className="glass-panel mt-16 rounded-2xl p-8 text-center">
          <p className="text-sm text-cream-muted">
            {isHi
              ? "कोई और सेवा चाहिए? संपर्क फ़ॉर्म से सेवा चुनें — हम WhatsApp पर जवाब देंगे।"
              : "Need another service? Use the contact form to select a service — we'll reply on WhatsApp."}
          </p>
          <a
            href={localePath(locale, "/contact")}
            className="mt-4 inline-block text-sm text-gold-400 hover:underline"
          >
            {isHi ? "संपर्क फ़ॉर्म →" : "Contact form →"}
          </a>
          <p className="mt-4 text-xs text-cream-muted/70">
            {isHi ? "WhatsApp:" : "WhatsApp:"} {settings.phoneDisplay}
          </p>
        </div>
      </div>
    </div>
  );
}
