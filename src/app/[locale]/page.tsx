import { notFound } from "next/navigation";
import HomePage from "@/components/HomePage";
import { isLocale } from "@/i18n/config";
import { getLocalizedProducts } from "@/i18n/localized";
import { ui } from "@/i18n/ui";

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <HomePage locale={locale} t={ui[locale]} products={getLocalizedProducts(locale)} />;
}
