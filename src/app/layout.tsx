import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Astrorely — Astrology You Can Rely On",
    template: "%s | Astrorely",
  },
  description:
    "Astrology you can rely on. Personal Vedic consultations by phone and WhatsApp for career, marriage, health, and life guidance.",
  metadataBase: new URL("https://astrorely.com"),
  openGraph: {
    title: "Astrorely — Astrology You Can Rely On",
    description: "Astrology you can rely on.",
    siteName: "Astrorely",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/astrorely-logo.jpg", width: 1024, height: 1024, alt: "Astrorely logo" }],
  },
  icons: {
    icon: "/astrorely-logo.jpg",
    apple: "/astrorely-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('astrorely-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`}
        </Script>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
