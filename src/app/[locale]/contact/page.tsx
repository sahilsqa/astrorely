import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig, type Locale } from "@/lib/site-config";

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
  const waMessage = encodeURIComponent(
    "Hi, I'd like to book an astrology consultation on Astrorely."
  );

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          {isHi ? "संपर्क करें" : "Get in Touch"}
        </h1>
        <p className="mt-4 text-lg text-cream-muted">
          {isHi
            ? "कॉल करें, WhatsApp करें, या नीचे फ़ॉर्म भरें। हम जल्द उत्तर देंगे।"
            : "Call, WhatsApp, or fill the form below. We'll get back to you soon."}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <ContactCard
              label={isHi ? "फ़ोन" : "Phone"}
              value={siteConfig.phoneDisplay}
              href={`tel:${siteConfig.phone}`}
            />
            <ContactCard
              label="WhatsApp"
              value={siteConfig.phoneDisplay}
              href={`https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`}
              external
            />
            <ContactCard
              label={isHi ? "ईमेल" : "Email"}
              value={siteConfig.email}
              href={`mailto:${siteConfig.email}`}
            />
            <p className="text-sm text-cream-muted/70">
              {isHi
                ? `संपर्क फ़ॉर्म का उत्तर ${siteConfig.responseTimeHours} घंटे के भीतर।`
                : `Contact form replies within ${siteConfig.responseTimeHours} hours.`}
            </p>
          </div>

          <div className="glass-panel rounded-xl p-6 lg:col-span-3">
            <h2 className="mb-6 font-display text-xl font-semibold">
              {isHi ? "संपर्क फ़ॉर्म" : "Contact Form"}
            </h2>
            <ContactForm locale={locale} />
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
      <p className="text-xs uppercase tracking-wider text-gold-500">{label}</p>
      <p className="mt-1 font-medium text-cream">{value}</p>
    </a>
  );
}
