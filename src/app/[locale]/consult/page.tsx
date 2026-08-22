import type { Metadata } from "next";
import Link from "next/link";
import { BookingActions } from "@/components/BookingActions";
import { PaymentSection } from "@/components/PaymentSection";
import { AstrologerCard } from "@/components/AstrologerCard";
import {
  getAllServicesForSelect,
  getAstrologers,
  getSiteSettingsWithFallback,
} from "@/lib/config";
import { formatInr } from "@/lib/format";
import { isLeadAstrologer } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "परामर्श" : "Consult",
  };
}

export default async function ConsultPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";

  const [settings, services, astrologers] = await Promise.all([
    getSiteSettingsWithFallback(),
    getAllServicesForSelect(),
    getAstrologers(),
  ]);

  const paymentServices = services.map((service) => ({
    id: service.id,
    nameEn: service.nameEn,
    nameHi: service.nameHi,
    priceInr: service.priceInr,
  }));

  const whatsappMessage = isHi
    ? "नमस्ते, मैं Astrorely पर परामर्श बुक करना चाहता/चाहती हूँ।"
    : "Hi, I'd like to book a consultation on Astrorely.";

  const prepareItems = isHi
    ? [
        "पूरा नाम",
        "जन्म तिथि (दिन/महीना/वर्ष)",
        "जन्म समय (यदि अज्ञात हो तो अनुमानित)",
        "जन्म स्थान (शहर, राज्य)",
        "परामर्श की सेवा",
        "पसंदीदा ज्योतिषी",
      ]
    : [
        "Full name",
        "Date of birth (day/month/year)",
        "Time of birth (approximate if unknown)",
        "Place of birth (city, state)",
        "Service for consultation",
        "Preferred astrologer",
      ];

  const pricePreview = services.slice(0, 4);
  const leadAstrologers = astrologers.filter((person) => isLeadAstrologer(person.slug));

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isHi ? "परामर्श बुक करें" : "Book a Consultation"}
        </h1>
        <p className="mt-4 text-lg text-cream-muted">
          {isHi
            ? "ज्योतिषी चुनें और कैलेंडर पर स्लॉट बुक करें, या WhatsApp पर संपर्क करें।"
            : "Choose an astrologer and book your slot on the calendar, or reach us on WhatsApp."}
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "ज्योतिषी चुनें" : "Choose an astrologer"}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {leadAstrologers.map((astrologer) => (
              <AstrologerCard key={astrologer.id} astrologer={astrologer} locale={locale} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "सेवा शुल्क" : "Service Pricing"}
          </h2>
          <p className="mt-2 text-sm text-cream-muted">
            {isHi
              ? "शुल्क सेवा के अनुसार अलग हो सकता है।"
              : "Pricing varies by service."}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {pricePreview.map((service) => (
              <div key={service.id} className="glass-panel rounded-xl p-6">
                <p className="font-display text-3xl font-semibold text-gold-400">
                  {formatInr(service.priceInr)}
                </p>
                <p className="mt-1 font-medium">
                  {isHi ? service.nameHi : service.nameEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "भुगतान" : "Payment"}
          </h2>
          <div className="glass-panel mt-6 space-y-4 rounded-xl p-6 text-sm leading-relaxed text-cream-muted">
            <p>
              {isHi
                ? "सेवा चुनें और UPI QR कोड से भुगतान करें। एक QR सभी सेवाओं के लिए — राशि सेवा के अनुसार बदलती है।"
                : "Select your service and pay via UPI QR code. One QR for all services — the amount changes based on the service selected."}
            </p>
            <PaymentSection
              locale={locale}
              services={paymentServices}
              upiQrUrl={settings.upiQrUrl}
            />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "सत्र से पहले तैयारी" : "What to Prepare"}
          </h2>
          <ul className="mt-6 space-y-3">
            {prepareItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-cream-muted">
                <span className="mt-0.5 text-gold-500">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 text-center">
          <p className="text-cream-muted">
            {isHi
              ? `${settings.responseTimeHours} घंटे के भीतर उत्तर।`
              : `We respond within ${settings.responseTimeHours} hours.`}
          </p>
          <div className="mt-6">
            <BookingActions
              locale={locale}
              calendlyUrl={settings.defaultCalendlyUrl}
              whatsapp={settings.whatsapp}
              whatsappMessage={whatsappMessage}
            />
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="mt-4 inline-block text-sm text-gold-400 hover:underline"
          >
            {isHi
              ? "या संपर्क फ़ॉर्म से ज्योतिषी और सेवा चुनें →"
              : "Or choose an astrologer and service on the contact form →"}
          </Link>
        </section>
      </div>
    </div>
  );
}
