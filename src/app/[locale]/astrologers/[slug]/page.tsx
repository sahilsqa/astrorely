import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendlyButton } from "@/components/CalendlyButton";
import { Button } from "@/components/Button";
import { AstrologerPhoto } from "@/components/AstrologerPhoto";
import {
  astrologerProfiles,
  hourSlots,
  isLeadAstrologer,
  servicesForAstrologerSlug,
} from "@/lib/content";
import { getAstrologers, getSiteSettingsWithFallback } from "@/lib/config";
import { formatInr } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import { siteConfig, type Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    astrologerProfiles
      .filter((profile) => isLeadAstrologer(profile.slug))
      .map((profile) => ({ locale, slug: profile.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const profile = astrologerProfiles.find((person) => person.slug === slug);
  if (!profile) return { title: locale === "hi" ? "ज्योतिषी" : "Astrologer" };

  return {
    title: locale === "hi" ? profile.nameHi : profile.nameEn,
    description: locale === "hi" ? profile.bioHi : profile.bioEn,
  };
}

export default async function AstrologerProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  const locale = loc as Locale;
  const isHi = locale === "hi";

  if (!isLeadAstrologer(slug)) notFound();

  const [people, settings] = await Promise.all([
    getAstrologers(),
    getSiteSettingsWithFallback(),
  ]);

  const astrologer =
    people.find((person) => person.slug === slug) ??
    astrologerProfiles.find((person) => person.slug === slug);

  if (!astrologer) notFound();

  const hours = isHi ? astrologer.hoursHi : astrologer.hoursEn;
  const slots = hourSlots(hours);
  const bio = isHi ? astrologer.bioHi : astrologer.bioEn;
  const offered = servicesForAstrologerSlug(slug);
  const others = people.filter(
    (person) => isLeadAstrologer(person.slug) && person.slug !== slug
  );

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-eyebrow">
          {isHi ? "हमारे ज्योतिषी" : "Our astrologers"}
        </p>
        <div className="mt-8 grid gap-10 md:grid-cols-[220px_1fr] md:items-start">
          <div className="mx-auto md:mx-0">
            <div className="h-52 w-52 overflow-hidden rounded-2xl border border-gold-500/25 bg-cosmic-900">
              <AstrologerPhoto
                src={astrologer.photo}
                alt={isHi ? astrologer.nameHi : astrologer.nameEn}
                width={208}
                height={208}
                className="h-full w-full object-cover object-top"
                priority
              />
            </div>
          </div>
          <div>
            {slug === "naveen" ? (
              <p className="text-sm uppercase tracking-[0.18em] text-gold-400">
                {isHi ? "मुख्य ज्योतिषी" : "Lead astrologer"}
              </p>
            ) : null}
            <h1 className="mt-2 font-display text-4xl font-semibold text-cream sm:text-5xl">
              {isHi ? astrologer.nameHi : astrologer.nameEn}
            </h1>
            <p className="mt-2 text-lg text-gold-400">
              {isHi ? astrologer.titleHi : astrologer.titleEn}
            </p>
            {bio ? (
              <p className="mt-5 max-w-2xl leading-relaxed text-cream-muted">{bio}</p>
            ) : null}

            {slots.length > 0 ? (
              <div className="glass-panel mt-8 rounded-xl p-5">
                <h2 className="font-display text-xl font-semibold text-cream">
                  {isHi ? "उपलब्ध समय (IST)" : "Consultation hours (IST)"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-cream-muted">
                  {slots.map((slot) => (
                    <li key={slot} className="flex items-start gap-2">
                      <span className="text-gold-400" aria-hidden>
                        ✦
                      </span>
                      {slot}
                    </li>
                  ))}
                  <li className="text-xs uppercase tracking-wide text-gold-500/80">
                    {isHi ? "प्रतिदिन" : "Every day"}
                  </li>
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-4">
              <CalendlyButton
                url={astrologer.calendlyUrl || settings.defaultCalendlyUrl}
                label={isHi ? "बुक करें" : "Book now"}
              />
              <Button href={localePath(locale, "/contact")} variant="ghost">
                {isHi ? "WhatsApp पर पूछें" : "Ask on WhatsApp"}
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-cream">
                {isHi ? "प्रदान की जाने वाली सेवाएँ" : "Services offered"}
              </h2>
              <p className="mt-2 text-cream-muted">
                {isHi
                  ? `${astrologer.nameHi} के साथ अपनी पसंद की सेवा चुनें और सीधे स्लॉट बुक करें:`
                  : `Choose a consultation and book an individual slot directly with ${astrologer.nameEn}:`}
              </p>
            </div>
            <Link
              href={localePath(locale, "/services")}
              className="text-sm text-gold-400 hover:underline"
            >
              {isHi ? "सभी सेवाएँ देखें →" : "View full catalog →"}
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {offered.map((service) => {
              const waText = encodeURIComponent(
                isHi
                  ? `नमस्ते, मैं ${astrologer.nameHi} के साथ "${service.nameHi}" सेवा बुक करना चाहता/चाहती हूँ।`
                  : `Hi, I'd like to book "${service.nameEn}" with ${astrologer.nameEn} on Astrorely.`
              );
              const waUrl = `https://wa.me/${settings.whatsapp}?text=${waText}`;

              return (
                <div
                  key={service.slug}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-gold-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs uppercase tracking-wide text-gold-400">
                        {isHi ? service.categoryTitleHi : service.categoryTitleEn}
                      </p>
                      <p className="font-display text-xl font-semibold text-gold-400">
                        {formatInr(service.priceInr)}
                      </p>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-medium text-cream">
                      {isHi ? service.nameHi : service.nameEn}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                      {isHi ? service.descHi : service.descEn}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gold-500/10 pt-4">
                    <CalendlyButton
                      url={astrologer.calendlyUrl || settings.defaultCalendlyUrl}
                      label={isHi ? "स्लॉट बुक करें" : "Book Slot"}
                      className="flex-1"
                    />
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold-500/30 px-3 py-2 text-xs font-medium text-cream-muted transition-colors hover:border-gold-400 hover:text-gold-400"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {others.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-cream">
              {isHi ? "अन्य ज्योतिषी" : "Other astrologers"}
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {others.map((person) => (
                <Link
                  key={person.slug}
                  href={localePath(locale, `/astrologers/${person.slug}`)}
                  className="rounded-full border border-gold-500/30 px-4 py-2 text-sm text-gold-400 hover:bg-gold-500/10"
                >
                  {isHi ? person.nameHi : person.nameEn}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
