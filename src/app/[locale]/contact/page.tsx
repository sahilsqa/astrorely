import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { getAllServicesForSelect, getAstrologers, getSiteSettingsWithFallback } from "@/lib/config";
import type { Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "संपर्क" : "Contact",
  };
}

export default async function ContactPage({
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

  const waMessage = encodeURIComponent(
    "Hi, I'd like to inquire about a service on Astrorely."
  );

  const serviceOptions = services.map((service) => ({
    id: service.id,
    label: isHi ? service.nameHi : service.nameEn,
  }));

  const astrologerOptions = astrologers.map((astrologer) => ({
    slug: astrologer.slug,
    label: isHi ? astrologer.nameHi : astrologer.nameEn,
  }));

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-4xl font-semibold text-cream sm:text-5xl">
          {isHi ? "संपर्क करें" : "Get in Touch"}
        </h1>
        <p className="mt-4 text-lg text-cream-muted">
          {isHi
            ? "अपना नाम, WhatsApp नंबर, ज्योतिषी और सेवा चुनें — हम आपको WhatsApp पर जोड़ देंगे।"
            : "Share your name, WhatsApp number, astrologer, and service — we'll connect with you on WhatsApp."}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <ContactCard
              label={isHi ? "फ़ोन" : "Phone"}
              value={settings.phoneDisplay}
              href={`tel:${settings.phone}`}
            />
            <ContactCard
              label="WhatsApp"
              value={settings.phoneDisplay}
              href={`https://wa.me/${settings.whatsapp}?text=${waMessage}`}
              external
            />
            <ContactCard
              label={isHi ? "ईमेल" : "Email"}
              value={settings.email}
              href={`mailto:${settings.email}`}
            />
            <p className="text-sm text-cream-muted/70">
              {isHi
                ? `फ़ॉर्म सबमिट करने के बाद WhatsApp खुलेगा। ईमेल बैकअप के रूप में भेजा जाता है।`
                : `WhatsApp opens after you submit the form. Email is sent as a backup.`}
            </p>
          </div>

          <div className="glass-panel rounded-xl p-6 lg:col-span-3">
            <h2 className="mb-6 font-display text-xl font-semibold text-cream">
              {isHi ? "ज्योतिषी और सेवा चुनें" : "Choose astrologer & service"}
            </h2>
            <ContactForm locale={locale} services={serviceOptions} astrologers={astrologerOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  const props = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...props}
      className="glass-panel block rounded-xl p-5 transition-colors hover:border-gold-500/40"
    >
      <p className="text-eyebrow">{label}</p>
      <p className="mt-1 font-medium text-cream">{value}</p>
    </a>
  );
}
