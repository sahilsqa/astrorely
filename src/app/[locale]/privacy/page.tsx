import type { Metadata } from "next";
import { siteConfig, type Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "गोपनीयता नीति" : "Privacy Policy",
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";

  const sections = isHi
    ? [
        {
          title: "हम कौन हैं",
          body: `${siteConfig.name} (${siteConfig.domain}) एक वैदिक ज्योतिष परामर्श सेवा है।`,
        },
        {
          title: "हम कौन सी जानकारी एकत्र करते हैं",
          body: "संपर्क फ़ॉर्म के माध्यम से: नाम, फ़ोन नंबर, ईमेल (वैकल्पिक), जन्म विवरण (वैकल्पिक), और आपका संदेश।",
        },
        {
          title: "जानकारी का उपयोग",
          body: "आपकी जानकारी केवल परामर्श बुकिंग, उत्तर देने, और ज्योतिष विश्लेषण के लिए उपयोग होती है। हम आपका डेटा तीसरे पक्ष को नहीं बेचते।",
        },
        {
          title: "डेटा सुरक्षा",
          body: "हम उचित उपाय करते हैं, पर इंटरनेट पर कोई भी प्रसारण 100% सुरक्षित नहीं है।",
        },
        {
          title: "अस्वीकरण",
          body: "ज्योतिष मार्गदर्शन प्रदान करता है, चिकित्सा, कानूनी, या वित्तीय सलाह नहीं। महत्वपूर्ण निर्णयों के लिए योग्य पेशेवरों से परामर्श करें।",
        },
        {
          title: "संपर्क",
          body: `प्रश्नों के लिए: ${siteConfig.email}`,
        },
      ]
    : [
        {
          title: "Who We Are",
          body: `${siteConfig.name} (${siteConfig.domain}) is a Vedic astrology consultation service.`,
        },
        {
          title: "Information We Collect",
          body: "Via the contact form: name, phone number, email (optional), birth details (optional), and your message.",
        },
        {
          title: "How We Use Information",
          body: "Your information is used solely to respond to inquiries, book consultations, and prepare astrological analysis. We do not sell your data to third parties.",
        },
        {
          title: "Data Security",
          body: "We take reasonable measures to protect your data, though no internet transmission is 100% secure.",
        },
        {
          title: "Disclaimer",
          body: "Astrology provides guidance, not medical, legal, or financial advice. Consult qualified professionals for important decisions.",
        },
        {
          title: "Contact",
          body: `Questions: ${siteConfig.email}`,
        },
      ];

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="prose-invert mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold">
          {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
        </h1>
        <p className="mt-4 text-sm text-cream-muted">
          {isHi ? "अंतिम अपडेट:" : "Last updated:"}{" "}
          {new Date().toLocaleDateString(isHi ? "hi-IN" : "en-IN")}
        </p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-semibold text-gold-400">
                {s.title}
              </h2>
              <p className="mt-2 leading-relaxed text-cream-muted">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
