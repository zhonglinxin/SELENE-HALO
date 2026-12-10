import { products, type Stock } from "@/data/products";
import type { Locale } from "@/i18n/config";
import { productContent } from "@/i18n/product-content";
import { ui } from "@/i18n/ui";
import { formatPrice } from "@/lib/format";

export type LocalizedSku = {
  name: string;
  priceDisplay: string;
  originalPriceDisplay?: string;
  stock: Stock;
  stockLabel: string;
};

export type LocalizedProduct = {
  id: string;
  code: string;
  name: string;
  shortName: string;
  label: string;
  tagline: string;
  image: string;
  gallery: string[];
  priceDisplay: string;
  /** 价格 + 币种，如 “$48 USD” */
  priceLine: string;
  originalPriceDisplay: string;
  priceNote?: string;
  material: string;
  specs: string[];
  highlights: string[];
  skus: LocalizedSku[];
  shipping: string;
  certificate: string;
  care: string;
};

function stockLabel(locale: Locale, stock: Stock): string {
  return ui[locale].stock[stock];
}

export function getLocalizedProduct(locale: Locale, id: string): LocalizedProduct | undefined {
  const shared = products.find((p) => p.id === id);
  const content = productContent[locale][id];
  if (!shared || !content) return undefined;
  const t = ui[locale];

  const fromPrefix = shared.priceFrom && locale !== "zh" ? `${t.priceFrom} ` : "";
  const fromSuffix = shared.priceFrom && locale === "zh" ? ` ${t.priceFrom}` : "";

  return {
    id: shared.id,
    code: shared.code,
    name: content.name,
    shortName: content.shortName,
    label: content.label,
    tagline: content.tagline,
    image: shared.image,
    gallery: shared.gallery,
    priceDisplay: `${fromPrefix}${formatPrice(locale, shared.price)}${fromSuffix}`,
    priceLine: locale === "zh" ? formatPrice(locale, shared.price) : `${fromPrefix}${formatPrice(locale, shared.price)} USD`,
    originalPriceDisplay: `${fromPrefix}${formatPrice(locale, shared.originalPrice)}${fromSuffix}`,
    priceNote: shared.premiumFrom
      ? t.priceNoteBracelet.replace("{price}", formatPrice(locale, shared.premiumFrom))
      : undefined,
    material: content.material,
    specs: content.specs,
    highlights: content.highlights,
    skus: shared.skus.map((sku) => ({
      name: content.skuNames[sku.nameKey] ?? sku.nameKey,
      priceDisplay: formatPrice(locale, sku.price),
      originalPriceDisplay: sku.originalPrice ? formatPrice(locale, sku.originalPrice) : undefined,
      stock: sku.stock,
      stockLabel: stockLabel(locale, sku.stock),
    })),
    shipping: content.shipping,
    certificate: content.certificate,
    care: content.care,
  };
}

export function getLocalizedProducts(locale: Locale): LocalizedProduct[] {
  return products.map((p) => getLocalizedProduct(locale, p.id)).filter((p): p is LocalizedProduct => Boolean(p));
}
