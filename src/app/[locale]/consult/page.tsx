import type { Metadata } from "next";
import { CallButton, WhatsAppButton } from "@/components/Button";
import { pricing, schedule } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import { siteConfig, type Locale } from "@/lib/site-config";
import Link from "next/link";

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

  const prepareItems = isHi
    ? [
        "पूरा नाम",
        "जन्म तिथि (दिन/महीना/वर्ष)",
        "जन्म समय (यदि अज्ञात हो तो अनुमानित)",
        "जन्म स्थान (शहर, राज्य)",
        "परामर्श का विषय या प्रश्न",
      ]
    : [
        "Full name",
        "Date of birth (day/month/year)",
        "Time of birth (approximate if unknown)",
        "Place of birth (city, state)",
        "Topic or question for consultation",
      ];

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          {isHi ? "परामर्श बुक करें" : "Book a Consultation"}
        </h1>
        <p className="mt-4 text-lg text-cream-muted">
          {isHi
            ? "फ़ोन या WhatsApp पर निजी, एक-से-एक वैदिक ज्योतिष परामर्श।"
            : "Private, one-on-one Vedic astrology sessions via phone or WhatsApp."}
        </p>

        {/* Schedule */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-gold-400">
            {isHi ? "उपलब्ध समय (IST)" : "Available Hours (IST)"}
          </h2>
          <div className="glass-panel mt-6 overflow-x-auto rounded-xl">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-gold-500/20 text-gold-500">
                  <th className="p-4 font-medium">{isHi ? "दिन" : "Day"}</th>
                  <th className="p-4 font-medium">{isHi ? "समय" : "Hours"}</th>
                  <th className="p-4 font-medium">{isHi ? "प्रकार" : "Type"}</th>
                </tr>
              </thead>
              <tbody className="text-cream-muted">
                {schedule.map((row, i) => (
                  <tr key={i} className="border-b border-gold-500/10 last:border-0">
                    <td className="p-4">{isHi ? row.daysHi : row.daysEn}</td>
                    <td className="p-4">{isHi ? row.hoursHi : row.hoursEn}</td>
                    <td className="p-4">{isHi ? row.typesHi : row.typesEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-gold-400">
            {isHi ? "शुल्क" : "Session Pricing"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {pricing.map((plan, i) => (
              <div key={i} className="glass-panel rounded-xl p-6">
                <p className="font-display text-3xl font-semibold text-gold-400">
                  {plan.price}
                </p>
                <p className="mt-1 font-medium">
                  {isHi ? plan.durationHi : plan.durationEn}
                </p>
                <p className="mt-2 text-sm text-cream-muted">
                  {isHi ? plan.descHi : plan.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-gold-400">
            {isHi ? "भुगतान" : "Payment"}
          </h2>
          <div className="glass-panel mt-6 space-y-4 rounded-xl p-6 text-sm leading-relaxed text-cream-muted">
            <p>
              {isHi
                ? "भुगतान ऑफ़लाइन होता है — UPI, बैंक ट्रांसfer, या नकद। बुकिंग की पुष्टि के बाद भुगतान विवरण (UPI ID) WhatsApp, कॉल, या ईमेल पर साझा किया जाएगा।"
                : "Payment is handled offline — via UPI, bank transfer, or cash. Payment details (UPI ID) are shared privately after your booking is confirmed, via WhatsApp, phone, or email."}
            </p>
            <p>
              {isHi
                ? "बुकिंग पुष्टि के बाद, सत्र से पहले भुगतान की अपेक्षा है।"
                : "Payment is expected before the session, once your booking slot is confirmed."}
            </p>
            <p className="text-gold-500/80">
              {isHi
                ? "कोई ऑनलाइन पेमेंट गेटवे नहीं — सीधा और पारदर्शी प्रक्रिया।"
                : "No online payment gateway — a direct and transparent process."}
            </p>
          </div>
        </section>

        {/* Prepare */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-gold-400">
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

        {/* CTA */}
        <section className="mt-16 text-center">
          <p className="text-cream-muted">
            {isHi
              ? `${siteConfig.responseTimeHours} घंटे के भीतर उत्तर।`
              : `We respond within ${siteConfig.responseTimeHours} hours.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <CallButton locale={locale} />
            <WhatsAppButton locale={locale} />
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="mt-4 inline-block text-sm text-gold-400 hover:underline"
          >
            {isHi ? "या संपर्क फ़ॉर्म भरें →" : "Or fill the contact form →"}
          </Link>
        </section>
      </div>
    </div>
  );
}
