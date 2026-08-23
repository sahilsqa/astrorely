import Link from "next/link";
import { Logo } from "@/components/Logo";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const isHi = locale === "hi";

  return (
    <footer className="theme-surface relative z-10 border-t">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={64} className="h-16 w-16 shrink-0" />
              <span className="font-display text-xl font-semibold text-cream">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-cream-muted">
              {isHi ? siteConfig.taglineHi : siteConfig.tagline}
            </p>
          </div>

          <div>
            <p className="text-eyebrow mb-3">
              {isHi ? "लिंक" : "Links"}
            </p>
            <ul className="space-y-2 text-sm text-cream-muted">
              <li>
                <Link href={localePath(locale, "/about")} className="hover:text-gold-400">
                  {isHi ? "ज्योतिषी" : "Astrologers"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/services")} className="hover:text-gold-400">
                  {isHi ? "सेवाएँ" : "Services"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/tarot")} className="hover:text-gold-400">
                  {isHi ? "टैरो" : "Tarot"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/consult")} className="hover:text-gold-400">
                  {isHi ? "परामर्श" : "Consult"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/contact")} className="hover:text-gold-400">
                  {isHi ? "संपर्क" : "Contact"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/privacy")} className="hover:text-gold-400">
                  {isHi ? "गोपनीयता" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/terms")} className="hover:text-gold-400">
                  {isHi ? "नियम" : "Terms"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-eyebrow mb-3">
              {isHi ? "संपर्क" : "Contact"}
            </p>
            <ul className="space-y-2 text-sm text-cream-muted">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-gold-400">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-400">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-ornament mt-10 text-xs">
          <span>✦</span>
        </div>

        <p className="mt-6 text-center text-xs text-cream-muted/70" suppressHydrationWarning>
          © 2026 {siteConfig.name}.{" "}
          {isHi
            ? "ज्योतिष मार्गदर्शन है, चिकित्सा या कानूनी सलाह नहीं।"
            : "Astrology is guidance, not medical or legal advice."}
        </p>
      </div>
    </footer>
  );
}
