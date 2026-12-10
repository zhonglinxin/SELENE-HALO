export const locales = ["en", "fr", "de", "es", "it", "zh"] as const;

export type Locale = (typeof locales)[number];

// 面向欧美用户，默认英文。
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  zh: "中文",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
