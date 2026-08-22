import type { Metadata } from "next";
import { PaymentSection } from "@/components/PaymentSection";
import { Button } from "@/components/Button";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import {
  getAstrologers,
  getServiceCategoriesWithServices,
  getSiteSettingsWithFallback,
} from "@/lib/config";
import { isLeadAstrologer } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "सेवाएँ" : "Services",
    description:
      locale === "hi"
        ? "विवाह, करियर, व्यापार, मानसिक उपचार और रत्न सलाह — AstroRely की पूरी सेवा सूची।"
        : "Full AstroRely service catalog — marriage, career, business, healing, and gemstone advisory.",
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";

  const [categories, settings, astrologers] = await Promise.all([
    getServiceCategoriesWithServices(),
    getSiteSettingsWithFallback(),
    getAstrologers(),
  ]);

  const paymentServices = categories.flatMap((category) =>
    category.services.map((service) => ({
      id: service.id,
      nameEn: service.nameEn,
      nameHi: service.nameHi,
      priceInr: service.priceInr,
    }))
  );

  const catalogAstrologers = astrologers
    .filter((person) => isLeadAstrologer(person.slug))
    .map((person) => ({
      slug: person.slug,
      nameEn: person.nameEn,
      nameHi: person.nameHi,
    }));

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-eyebrow">
          {isHi ? "AstroRely · सेवा सूची" : "AstroRely · Service Catalog"}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isHi ? "हमारी सेवाएँ" : "Our Services"}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-cream-muted">
          {isHi
            ? "ज्योतिषी के अनुसार फ़िल्टर करें, सेवा चुनें, और कैलेंडर या UPI से आगे बढ़ें।"
            : "Filter by astrologer, pick a service, then book on the calendar or pay via UPI."}
        </p>

        <div className="mt-12">
          <ServicesCatalog
            locale={locale}
            categories={categories}
            astrologers={catalogAstrologers}
            calendlyUrl={settings.defaultCalendlyUrl}
          />
        </div>

        <div className="glass-panel mt-20 rounded-2xl p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {isHi ? "भुगतान या बुकिंग" : "Payment or booking"}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-cream-muted">
            {isHi
              ? "कैलेंडर पर बुक करें, UPI QR से भुगतान करें, या सेवा चुनकर WhatsApp पर संपर्क करें।"
              : "Book on the calendar, pay via UPI QR, or select a service and reach us on WhatsApp."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href={localePath(locale, "/consult")}>
              {isHi ? "परामर्श बुक करें" : "Book a consultation"}
            </Button>
            <PaymentSection
              locale={locale}
              services={paymentServices}
              upiQrUrl={settings.upiQrUrl}
            />
            <Button href={localePath(locale, "/contact")} variant="ghost">
              {isHi ? "WhatsApp पर पूछें" : "Ask on WhatsApp"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
