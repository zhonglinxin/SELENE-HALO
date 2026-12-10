import { isLocale, type Locale } from "@/i18n/config";

/**
 * 客服兜底回答的语言，优先按用户实际输入判断，而不是页面语言。
 * 页面语言作为用户未显式使用其它语言时的默认值。
 */
export function detectMessageLocale(message: string, pageLocale: Locale): Locale {
  const lower = message.toLowerCase();

  // 中文最明确：出现汉字就是中文提问
  if (/[\u4e00-\u9fff]/.test(message)) return "zh";

  // 中文站点但用户没写中文 → 视为英文
  if (pageLocale === "zh") return "en";

  // 明显的其它语言特征，覆盖「页面语言 ≠ 提问语言」的情况。
  // 用精确词边界，避免 certificados / certificats / certificati 互相误判。
  if (/[¿¡ñ]|\bcu[áa]nto\b|\bqu[ée]\b|\bprecio\b|\bpendientes\b|\bcertificados?\b|\benv[íi]o\b|\btarda\b/.test(lower)) return "es";
  if (/[äöüß]|\bwas\b|\bwie\b|\bkosten\b|\bpreis\b|\bversand\b|\bzertifikat\w*\b|\bpflege\b/.test(lower)) return "de";
  if (/\bscelgo\b|\bscegli\w*\b|\bcertificati\b|\bspedizione\b|\bquanto\b|\bgli\b|\bprezzo\b|\borecchini\b|\bciondolo\b/.test(lower)) return "it";
  if (/[ûçœ]|\bcombien\b|\bco[uû]te(?:nt)?\b|\bboucles\b|\boreille\b|\bvous\b|\bquel(?:le)?\b|\bprix\b|\bavec\b|\bchoisir\b|\blivraison\b|\bcertificats?\b|\bentreten\w*\b/.test(lower)) return "fr";

  return pageLocale;
}

export function resolveLocale(value: unknown, fallback: Locale = "en"): Locale {
  return typeof value === "string" && isLocale(value) ? value : fallback;
}
