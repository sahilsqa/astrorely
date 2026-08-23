"use client";

import { useTheme } from "@/components/ThemeProvider";
import type { Locale } from "@/lib/site-config";

interface ThemeToggleProps {
  locale: Locale;
  className?: string;
}

export function ThemeToggle({ locale, className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isHi = locale === "hi";
  const label =
    theme === "light"
      ? isHi
        ? "डार्क मोड"
        : "Dark mode"
      : isHi
        ? "लाइट मोड"
        : "Light mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      suppressHydrationWarning
      className={`inline-flex items-center justify-center rounded-full border border-gold-500/30 p-2 text-gold-500 transition-colors hover:border-gold-400 hover:bg-gold-500/10 ${className}`}
    >
      {theme === "light" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );
}
