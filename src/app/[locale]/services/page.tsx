import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { serviceCategories } from "@/lib/content";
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
        ? "SoulBound, Destiny Navigator, Core-5, Mental Healing और Gemstone Advisory — AstroRely की पूरी सेवा सूची।"
        : "Full AstroRely service catalog — SoulBound, Destiny Navigator, Core-5, Mental Healing, and Gemstone Advisory.",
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

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.2em] text-gold-500">
          {isHi ? "AstroRely · सेवा सूची" : "AstroRely · Service Catalog"}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
          {isHi ? "हमारी सेवाएँ" : "Our Services"}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-cream-muted">
          {isHi
            ? "विवाह से करियर, निदान से मानसिक उपचार और प्रमाणित रत्न — हर सेवा आपकी कुंडली और जीवन की स्थिति के अनुसार तैयार की जाती है।"
            : "From marriage and career to diagnostics, mental healing, and certified gemstones — every service is tailored to your chart and life context."}
        </p>

        <div className="mt-16 space-y-16">
          {serviceCategories.map((cat, index) => (
            <section key={cat.id} id={cat.id}>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-3xl font-bold text-gold-500/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-gold-400">
                    {isHi ? cat.titleHi : cat.titleEn}
                  </h2>
                  <p className="mt-1 text-sm text-cream-muted">
                    {isHi ? cat.subtitleHi : cat.subtitleEn}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {cat.items.map((item) => (
                  <div key={item.nameEn} className="glass-panel rounded-xl p-5">
                    <h3 className="font-display text-lg font-medium">
                      {isHi ? item.nameHi : item.nameEn}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                      {isHi ? item.descHi : item.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="glass-panel mt-20 rounded-2xl p-8 text-center">
          <h2 className="font-display text-2xl font-semibold">
            {isHi ? "कौन सी सेवा आपके लिए है?" : "Not sure which service fits?"}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-cream-muted">
            {isHi
              ? "संपर्क फ़ॉर्म में अपना विषय चुनें या सीधे कॉल/WhatsApp करें — हम सही परामर्श की सिफारिश करेंगे।"
              : "Pick a topic in the contact form or call/WhatsApp us — we'll recommend the right consultation."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href={localePath(locale, "/contact")}>
              {isHi ? "संपर्क करें" : "Get in touch"}
            </Button>
            <Button href={localePath(locale, "/consult")} variant="ghost">
              {isHi ? "बुकिंग विवरण →" : "Booking details →"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
