import { ThemeProvider } from "@/components/ThemeProvider";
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
    images: [{ url: "/logo.png", width: 2078, height: 640, alt: "Astrorely logo" }],
  },
  icons: {
    icon: "/om-symbol.png",
    apple: "/om-symbol.png",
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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('astrorely-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){document.documentElement.setAttribute('data-theme','light')}})();(function(){try{var o=new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(m[i].attributeName==='bis_skin_checked'||m[i].attributeName==='data-new-gr-c-s-check-loaded'||m[i].attributeName==='data-gr-ext-installed'){m[i].target.removeAttribute(m[i].attributeName);}}});o.observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:['bis_skin_checked','data-new-gr-c-s-check-loaded','data-gr-ext-installed']});}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
