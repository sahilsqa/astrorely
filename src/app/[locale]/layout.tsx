import { notFound } from "next/navigation";
import { CosmicBackground } from "@/components/CosmicBackground";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { siteConfig, type Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!siteConfig.locales.includes(locale as Locale)) notFound();

  return (
    <>
      <CosmicBackground />
      <div className="relative z-10 flex min-h-screen flex-col pb-16 md:pb-0">
        <Header locale={locale as Locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale as Locale} />
        <MobileCTA locale={locale as Locale} />
      </div>
    </>
  );
}
