import Link from "next/link";
import { isLeadAstrologer, parsePractitioners, practitionerToSlug } from "@/lib/content";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export function PractitionerChips({
  value,
  locale,
  prefixEn = "Offered by",
  prefixHi = "सेवा देते हैं",
}: {
  value?: string | null;
  locale: Locale;
  prefixEn?: string;
  prefixHi?: string;
}) {
  const names = parsePractitioners(value);
  if (names.length === 0) return null;

  const isHi = locale === "hi";

  return (
    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gold-400">
      <span className="text-cream-muted/80">{isHi ? prefixHi : prefixEn}</span>
      {names.map((name) => {
        const slug = practitionerToSlug(name);
        if (!isLeadAstrologer(slug)) {
          return (
            <span key={name} className="rounded-full border border-gold-500/25 px-2 py-0.5">
              {name}
            </span>
          );
        }

        return (
          <Link
            key={name}
            href={localePath(locale, `/astrologers/${slug}`)}
            className="rounded-full border border-gold-500/30 px-2 py-0.5 transition-colors hover:border-gold-400 hover:bg-gold-500/10"
          >
            {name}
          </Link>
        );
      })}
    </p>
  );
}
