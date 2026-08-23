import type { Metadata } from "next";
import { CalendlyButton } from "@/components/CalendlyButton";
import { AstrologerCard } from "@/components/AstrologerCard";
import { getAstrologers, getSiteSettingsWithFallback } from "@/lib/config";
import { formatInr } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

const TAROT_PRICE = 499;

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
            ? `टैरो रीडिंग बुक करें — ${formatInr(TAROT_PRICE)}। ज्योतिषी चुनें और कैलेंडर से समय तय करें।`
            : `Book a tarot reading for ${formatInr(TAROT_PRICE)}. Choose a reader and confirm your slot on the calendar.`}
        </p>

        <div className="glass-panel mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div>
            <p className="text-sm text-cream-muted">{isHi ? "टैरो सत्र" : "Tarot session"}</p>
            <p className="font-display text-3xl font-semibold text-gold-400">{formatInr(TAROT_PRICE)}</p>
          </div>
          <CalendlyButton
            url={settings.defaultCalendlyUrl}
            label={isHi ? "बुक करें" : "Book"}
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {astrologers.map((astrologer) => (
            <AstrologerCard key={astrologer.id} astrologer={astrologer} locale={locale} />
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
              ? "कोई और सेवा चाहिए? संपर्क फ़ॉर्म से ज्योतिषी और सेवा चुनें — हम WhatsApp पर जवाब देंगे।"
              : "Need another service? Choose an astrologer and service on the contact form — we'll reply on WhatsApp."}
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
