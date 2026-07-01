import type { Metadata } from "next";
import { siteConfig, type Locale } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "hi" ? "नियम और शर्तें" : "Terms of Service",
  };
}

export default async function TermsPage({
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
          title: "सेवा",
          body: "Astrorely वैदिक ज्योतिष परामर्श प्रदान करता है — फ़ोन और WhatsApp के माध्यम से, निर्धारित समय पर।",
        },
        {
          title: "बुकिंग",
          body: "बुकिंग कॉल, WhatsApp, या संपर्क फ़ॉर्म के माध्यम से होती है। स्लॉट पुष्टि के बाद ही तय माना जाएगा।",
        },
        {
          title: "भुगतान",
          body: "भुगतान ऑफ़लाइन (UPI/बैंक/नकद) है। विवरण बुकिंग पुष्टि के बाद साझा किए जाते हैं। सत्र से पहले भुगतान अपेक्षित है।",
        },
        {
          title: "रद्दीकरण",
          body: "कृपया निर्धारित समय से कम से कम 4 घंटे पहले रद्द या पुनर्निर्धारित करें।",
        },
        {
          title: "धनवापसी",
          body: "यदि सत्र रद्द किया जाता है (हमारी ओर से), पूर्ण धनवापसी। अन्यथा, केस-दर-केस आधार पर।",
        },
        {
          title: "सीमाएँ",
          body: "ज्योतिष मार्गदर्शन है, गारंटीशुदा भविष्यवाणी नहीं। चिकित्सा, कानूनी, निवेश निर्णयों के लिए विशेषज्ञों से सलाह लें।",
        },
      ]
    : [
        {
          title: "Service",
          body: "Astrorely provides Vedic astrology consultations via phone and WhatsApp during scheduled hours.",
        },
        {
          title: "Booking",
          body: "Bookings are made via call, WhatsApp, or the contact form. A slot is confirmed only after we reply.",
        },
        {
          title: "Payment",
          body: "Payment is offline (UPI/bank/cash). Details are shared after booking confirmation. Payment is expected before the session.",
        },
        {
          title: "Cancellation",
          body: "Please cancel or reschedule at least 4 hours before your appointment.",
        },
        {
          title: "Refunds",
          body: "Full refund if we cancel the session. Otherwise, handled case-by-case.",
        },
        {
          title: "Limitations",
          body: "Astrology offers guidance, not guaranteed predictions. Seek specialists for medical, legal, and investment decisions.",
        },
      ];

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold">
          {isHi ? "नियम और शर्तें" : "Terms of Service"}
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
