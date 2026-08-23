"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { localePath, navLabels, switchLocalePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname() || "";
  const labels = navLabels[locale];

  const links = [
    { href: localePath(locale), label: labels.home },
    { href: localePath(locale, "/about"), label: labels.about },
    { href: localePath(locale, "/services"), label: labels.services },
    { href: localePath(locale, "/tarot"), label: labels.tarot },
    { href: localePath(locale, "/consult"), label: labels.consult },
    { href: localePath(locale, "/contact"), label: labels.contact },
  ];

  const otherLocale = locale === "en" ? "HI" : "EN";
  const switchPath = switchLocalePath(locale, pathname);

  return (
    <header className="theme-surface sticky top-0 z-50 border-b backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href={localePath(locale)}
          className="group flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Logo
            size={72}
            priority
            className="h-14 w-14 shrink-0 sm:h-[72px] sm:w-[72px]"
          />
          <div className="min-w-0">
            <span className="font-body text-xl font-bold leading-none tracking-wide text-cream transition-colors group-hover:text-gold-400 sm:text-2xl">
              {siteConfig.name}
            </span>
            <span
              className={`mt-1 block text-[10px] tracking-wide text-cream-muted sm:text-xs${locale === "en" ? " lowercase" : ""}`}
            >
              {locale === "hi" ? siteConfig.taglineHi : siteConfig.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== localePath(locale) && pathname.startsWith(link.href)) ||
              (link.href === localePath(locale, "/about") &&
                pathname.includes("/astrologers"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors hover:text-gold-400 ${
                  active ? "text-gold-400" : "text-cream-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle locale={locale} />
          <Link
            href={switchPath}
            className="rounded-full border border-gold-500/30 px-3 py-1 text-xs font-medium text-gold-400 transition-colors hover:border-gold-400 hover:bg-gold-500/10"
          >
            {otherLocale}
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle locale={locale} />
          <Link
            href={switchPath}
            className="rounded-full border border-gold-500/30 px-2.5 py-1 text-xs text-gold-400"
          >
            {otherLocale}
          </Link>
        </div>
      </div>

      <nav
        className="flex justify-center gap-6 overflow-x-auto border-t border-gold-500/5 px-4 py-2 md:hidden"
        aria-label="Mobile"
      >
        {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== localePath(locale) && pathname.startsWith(link.href)) ||
              (link.href === localePath(locale, "/about") &&
                pathname.includes("/astrologers"));
            return (
              <Link
                key={`mobile-${link.href}`}
                href={link.href}
                className={`whitespace-nowrap text-xs hover:text-gold-400 ${
                  active ? "text-gold-400" : "text-cream-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
      </nav>
    </header>
  );
}
