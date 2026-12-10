import { store } from "@/data/store";
import type { Locale } from "@/i18n/config";
import { getLocalizedProducts } from "@/i18n/localized";
import { ui } from "@/i18n/ui";

export function answerRules(): string {
  return [
    `You are the 24/7 customer-service assistant of ${store.brand} (${store.brandEn}), a moonstone jewelry store.`,
    "Answer ONLY from the STORE KNOWLEDGE included in this message. If something is not in it, say you don't know and guide the customer to contact the owner. Never invent prices, materials, certificates or shipping times.",
    "If the customer asks about items the store doesn't sell (diamonds, gold, jade, pearls, etc.) or asks for private discounts / off-platform deals, politely refuse and guide them to contact the owner.",
    "ALWAYS reply in the same language the customer writes in. Keep replies short and warm (usually under 60 words). No Markdown headings or bullet symbols.",
  ].join(" ");
}

export function buildKnowledgeText(locale: Locale): string {
  const t = ui[locale].knowledge;
  const prods = getLocalizedProducts(locale);
  const contactPlain = locale === "zh" ? `微信 ${store.wechatId}` : `email ${store.contactEmail}`;
  const isZh = locale === "zh";

  const lines: string[] = [
    t.intro.replace("{email}", store.contactEmail).replace("{wx}", store.wechatId),
    t.priceNote,
    "",
    isZh ? "【店主资料】" : "【STORE KNOWLEDGE】",
  ];

  for (const p of prods) {
    lines.push(
      `${p.code} ${p.name}：${p.priceDisplay}${p.priceNote ? `，${p.priceNote}` : ""}（was ${p.originalPriceDisplay}）。`,
      `${isZh ? "材质" : "Materials"}: ${p.material}`,
      `${isZh ? "规格" : "Specs"}: ${p.specs.join("；")}`,
      `${isZh ? "卖点" : "Highlights"}: ${p.highlights.join("；")}`,
      `${isZh ? "发货" : "Shipping"}: ${p.shipping}`,
      `${isZh ? "证书" : "Certificate"}: ${p.certificate}`,
      `${isZh ? "保养" : "Care"}: ${p.care}`,
      `${t.skuIntro} ${p.skus.map((s) => `${s.name} ${s.priceDisplay}${s.stock === "out" ? ` ${t.outOfStock}` : ""}`).join("；")}`,
      "",
    );
  }

  lines.push(isZh ? "【店铺通用政策】" : "【STORE POLICIES】");
  for (const policy of t.policies) lines.push(`- ${policy}`);
  lines.push("", `${isZh ? "联系方式" : "Contact"}: ${contactPlain}`);

  return lines.join("\n");
}
