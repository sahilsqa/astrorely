import Link from "next/link";
import { CalendlyButton } from "@/components/CalendlyButton";
import { AstrologerPhoto } from "@/components/AstrologerPhoto";
import { hourSlots, isLeadAstrologer } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export interface AstrologerCardData {
  id?: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  titleEn: string;
  titleHi: string;
  photo: string;
  calendlyUrl: string;
  hoursEn?: string;
  hoursHi?: string;
  bioEn?: string;
  bioHi?: string;
}

export function AstrologerCard({
  astrologer,
  locale,
  showBook = true,
  featured = false,
}: {
  astrologer: AstrologerCardData;
  locale: Locale;
  showBook?: boolean;
  featured?: boolean;
}) {
  const isHi = locale === "hi";
  const hours = isHi ? astrologer.hoursHi : astrologer.hoursEn;
  const bio = isHi ? astrologer.bioHi : astrologer.bioEn;
  const slots = hourSlots(hours);
  const profileHref = localePath(locale, `/astrologers/${astrologer.slug}`);
  const isLead = isLeadAstrologer(astrologer.slug);

  return (
    <article
      className={`glass-panel rounded-2xl p-6 text-center ${
        featured ? "ring-1 ring-gold-500/40" : ""
      }`}
    >
      {featured ? (
        <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-gold-400">
          {isHi ? "मुख्य ज्योतिषी" : "Lead astrologer"}
        </p>
      ) : null}
      <Link href={isLead ? profileHref : localePath(locale, "/about")} className="block">
        <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border border-gold-500/20 bg-cosmic-900">
          <AstrologerPhoto
            src={astrologer.photo}
            alt={isHi ? astrologer.nameHi : astrologer.nameEn}
            width={144}
            height={144}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <h2 className="mt-5 font-display text-xl font-semibold text-cream">
          {isHi ? astrologer.nameHi : astrologer.nameEn}
        </h2>
        <p className="mt-1 text-sm text-gold-400">
          {isHi ? astrologer.titleHi : astrologer.titleEn}
        </p>
      </Link>
      {slots.length > 0 ? (
        <ul className="mt-4 space-y-1 text-xs leading-relaxed text-cream-muted">
          {slots.map((slot) => (
            <li key={slot}>{slot}</li>
          ))}
          <li className="text-[11px] uppercase tracking-wide text-gold-500/80">
            {isHi ? "IST · प्रतिदिन" : "IST · every day"}
          </li>
        </ul>
      ) : null}
      {bio ? (
        <p className="mt-4 text-sm leading-relaxed text-cream-muted">{bio}</p>
      ) : null}
      <div className="mt-6 flex flex-col gap-3">
        {isLead ? (
          <Link
            href={profileHref}
            className="text-sm text-gold-400 hover:underline"
          >
            {isHi ? "सेवाएँ और समय देखें →" : "View services & hours →"}
          </Link>
        ) : null}
        {showBook ? (
          <CalendlyButton
            url={astrologer.calendlyUrl}
            label={isHi ? "बुक करें" : "Book Now"}
            className="w-full"
          />
        ) : null}
      </div>
    </article>
  );
}
