import type { Locale } from "@/i18n/config";
import { store } from "@/data/store";

// 汇率占位：1 CNY ≈ 0.14 USD。上线前按实时汇率调整，或直接在下方改用人工定价。
const USD_PER_CNY = 0.14;

function trimNumber(value: number): string {
  return String(Number(value.toFixed(2)));
}

export function formatPrice(locale: Locale, value: number): string {
  if (locale === "zh") return `¥${trimNumber(value)}`;
  return `$${trimNumber(Math.round(value * USD_PER_CNY * 100) / 100)}`;
}

export function contactLine(locale: Locale): string {
  return locale === "zh"
    ? `微信 ${store.wechatId}`
    : `${store.contactEmail}`;
}
