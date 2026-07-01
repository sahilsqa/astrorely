import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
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
    default: "Astrorely — Trusted Vedic Astrology Consultations",
    template: "%s | Astrorely",
  },
  description:
    "Personal Vedic astrology consultations by phone and WhatsApp. Book a session with Pt. Vikram Sharma for career, marriage, health, and life guidance.",
  metadataBase: new URL("https://astrorely.com"),
  openGraph: {
    title: "Astrorely — Trusted Vedic Astrology Consultations",
    description: "Personal Vedic astrology consultations you can rely on.",
    siteName: "Astrorely",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
