import { redirect } from "next/navigation";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site-config";

export default async function AstrologersIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(localePath(locale as Locale, "/about"));
}
