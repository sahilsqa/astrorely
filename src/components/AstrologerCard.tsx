import Image from "next/image";
import { CalendlyButton } from "@/components/CalendlyButton";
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
}: {
  astrologer: AstrologerCardData;
  locale: Locale;
  showBook?: boolean;
}) {
  const isHi = locale === "hi";
  const hours = isHi ? astrologer.hoursHi : astrologer.hoursEn;
  const bio = isHi ? astrologer.bioHi : astrologer.bioEn;

  return (
    <article className="glass-panel rounded-2xl p-6 text-center">
      <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border border-gold-500/20 bg-cosmic-900">
        <Image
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
      {hours ? (
        <p className="mt-3 text-xs leading-relaxed text-cream-muted">{hours}</p>
      ) : null}
      {bio ? (
        <p className="mt-4 text-sm leading-relaxed text-cream-muted">{bio}</p>
      ) : null}
      {showBook ? (
        <div className="mt-6">
          <CalendlyButton
            url={astrologer.calendlyUrl}
            label={isHi ? "बुक करें" : "Book Now"}
            className="w-full"
          />
        </div>
      ) : null}
    </article>
  );
}
