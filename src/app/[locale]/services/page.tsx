import type { Metadata } from "next";
import { CalendlyButton } from "@/components/CalendlyButton";
import { PaymentSection } from "@/components/PaymentSection";
import { Button } from "@/components/Button";
import { formatInr } from "@/lib/format";
import {
  getServiceCategoriesWithServices,
  getSiteSettingsWithFallback,
} from "@/lib/config";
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

  const [categories, settings] = await Promise.all([
    getServiceCategoriesWithServices(),
    getSiteSettingsWithFallback(),
  ]);

  const paymentServices = categories.flatMap((category) =>
    category.services.map((service) => ({
      id: service.id,
      nameEn: service.nameEn,
      nameHi: service.nameHi,
      priceInr: service.priceInr,
    }))
  );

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
            ? "ज्योतिषी और सेवा चुनें, कैलेंडर पर बुक करें या UPI से भुगतान करें।"
            : "Choose an astrologer and service, book on the calendar, or pay via UPI."}
        </p>

        <div className="mt-16 space-y-16">
          {categories.map((cat, index) => (
            <section key={cat.id} id={cat.id}>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-3xl font-bold text-gold-500/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-cream">
                    {isHi ? cat.titleHi : cat.titleEn}
                  </h2>
                  <p className="text-subheading mt-1 text-sm">
                    {isHi ? cat.subtitleHi : cat.subtitleEn}
                  </p>
                  {cat.practitioners ? (
                    <p className="mt-1 text-xs text-gold-400">{cat.practitioners}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {cat.services.map((item) => (
                  <div key={item.id} className="glass-panel rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-medium text-cream">
                          {isHi ? item.nameHi : item.nameEn}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                          {isHi ? item.descHi : item.descEn}
                        </p>
                        {item.practitioners ? (
                          <p className="mt-2 text-xs text-gold-400">{item.practitioners}</p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-3">
                        <p className="font-display text-xl font-semibold text-gold-400">
                          {formatInr(item.priceInr)}
                        </p>
                        <CalendlyButton
                          url={settings.defaultCalendlyUrl}
                          label={isHi ? "बुक करें" : "Book"}
                          variant="secondary"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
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
            <CalendlyButton
              url={settings.defaultCalendlyUrl}
              label={isHi ? "कैलेंडर पर बुक करें" : "Book on calendar"}
            />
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
