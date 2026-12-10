"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import ChatWidget from "@/components/ChatWidget";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import PurchaseModal from "@/components/PurchaseModal";
import { heroImage } from "@/data/products";
import { store } from "@/data/store";
import { localeNames, locales, type Locale } from "@/i18n/config";
import type { LocalizedProduct } from "@/i18n/localized";
import type { Ui } from "@/i18n/ui";

type Prefill = { text: string; token: number } | null;

const consultTemplates: Record<Locale, string> = {
  en: "I'm interested in the {name} — could you tell me about materials, price and certificates?",
  fr: "Je suis intéressé(e) par {name} — pouvez-vous me parler des matériaux, du prix et des certificats ?",
  de: "Ich interessiere mich für {name} — kannst du mir Material, Preis und Zertifikat sagen?",
  es: "Me interesa {name} — ¿puedes contarme materiales, precio y certificados?",
  it: "Mi interessa {name} — puoi dirmi materiali, prezzo e certificati?",
  zh: "我想了解{name}，请介绍材质、价格和证书情况",
};

// 工艺与承诺区的三枚细线图标
const pillarIcons = [
  <path key="sparkle" strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />,
  <path key="gem" strokeLinecap="round" strokeLinejoin="round" d="M3.75 8.25l2.25-4.5h12l2.25 4.5M3.75 8.25h16.5M3.75 8.25L12 20.25l8.25-12M9.75 8.25L12 20.25l2.25-12" />,
  <path key="globe" strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />,
];

type Props = {
  locale: Locale;
  t: Ui;
  products: LocalizedProduct[];
};

export default function HomePage({ locale, t, products }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<LocalizedProduct | null>(null);
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>(null);
  const prefillToken = useRef(0);
  const pathname = usePathname() || `/${locale}`;

  const contactValue = locale === "zh" ? store.wechatId : store.contactEmail;

  function switchHref(target: Locale): string {
    const segments = pathname.split("/").filter(Boolean);
    segments[0] = target;
    return `/${segments.join("/")}`;
  }

  function consult(product: LocalizedProduct) {
    setSelectedProduct(null);
    setPrefill({
      text: consultTemplates[locale].replace("{name}", product.shortName),
      token: ++prefillToken.current,
    });
    setChatOpen(true);
  }

  const navLinks = (
    <>
      <a href="#story" onClick={() => setMenuOpen(false)} className="transition hover:text-charcoal">{t.nav.story}</a>
      <a href="#products" onClick={() => setMenuOpen(false)} className="transition hover:text-charcoal">{t.nav.products}</a>
    </>
  );

  return (
    <main>
      {/* 吸顶导航：左导航 / 中字标 / 右语言与联系 */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-pearl/90 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:h-20 sm:px-8">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="-ml-2 rounded-sm p-2 text-charcoal transition hover:opacity-60 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h16.5" />
              </svg>
            </button>
            <nav className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-widest text-charcoal/80 md:flex">{navLinks}</nav>
          </div>

          <a href="#top" className="flex items-baseline gap-3 text-charcoal">
            <span className="font-serif text-xl font-medium uppercase tracking-widest2 sm:text-2xl">{store.brandEn}</span>
            {locale === "zh" && <span className="hidden font-serif text-base tracking-[0.2em] sm:inline">{store.brand}</span>}
          </a>

          <div className="flex items-center justify-end gap-3 sm:gap-6">
            <select
              aria-label="language"
              value={locale}
              onChange={(event) => {
                window.location.href = switchHref(event.target.value as Locale);
              }}
              className="cursor-pointer appearance-none bg-transparent pr-4 text-right text-[11px] uppercase tracking-widest text-charcoal/80 outline-none transition hover:text-charcoal"
            >
              {locales.map((item) => (
                <option key={item} value={item}>{localeNames[item]}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setPurchaseOpen(true)}
              className="hidden whitespace-nowrap border border-charcoal px-4 py-2 text-[11px] font-medium uppercase tracking-widest text-charcoal transition hover:bg-charcoal hover:text-pearl sm:block"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-hairline bg-pearl px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-xs uppercase tracking-widest text-charcoal">{navLinks}</nav>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setPurchaseOpen(true);
              }}
              className="mt-4 w-full border border-charcoal py-3 text-[11px] uppercase tracking-widest text-charcoal"
            >
              {t.nav.contact}
            </button>
          </div>
        )}
      </header>

      {/* 首屏：左大图 + 右杂志式文案 */}
      <section id="top" className="border-b border-hairline">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:min-h-[82vh] lg:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden bg-alabaster sm:aspect-[16/11] lg:col-span-7 lg:aspect-auto lg:min-h-[70vh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImage}
              alt={t.hero.floatSub}
              className="absolute inset-0 h-full w-full animate-fade-up object-cover object-[50%_30%]"
            />
          </div>

          <div className="flex flex-col justify-center bg-pearl px-6 py-14 sm:px-12 lg:col-span-5 lg:px-16 lg:py-20">
            <p className="animate-fade-up text-[11px] uppercase tracking-widest2 text-taupe">{t.hero.eyebrow}</p>
            <h1 className="mt-5 animate-fade-up font-serif text-5xl font-light leading-[1.08] text-charcoal sm:text-6xl">
              {t.hero.title1}
              <br />
              <span className="italic font-normal">{t.hero.title2}</span>
            </h1>
            <p className="mt-6 max-w-md animate-fade-up text-sm font-light leading-relaxed text-taupe sm:text-[15px]">{t.hero.paragraph}</p>
            <div className="mt-10 animate-fade-up">
              <a
                href="#products"
                className="inline-flex items-center justify-center border border-charcoal px-8 py-4 text-[11px] font-medium uppercase tracking-widest2 text-charcoal transition duration-300 hover:bg-charcoal hover:text-pearl"
              >
                {t.hero.ctaBrowse}
              </a>
            </div>
            <p className="mt-8 animate-fade-up text-[11px] uppercase tracking-widest text-taupe/70">{t.hero.floatSub}</p>
            <div className="mt-8 grid animate-fade-up grid-cols-2 gap-2 border-t border-hairline pt-6 text-center text-[10px] uppercase leading-relaxed tracking-wide text-taupe sm:grid-cols-3 sm:gap-4 sm:text-[11px] sm:tracking-widest">
              {t.hero.stats.map((stat, index) => (
                <span key={stat} className={`break-words ${index === 2 ? "col-span-2 sm:col-span-1" : ""}`}>{stat}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 精选系列：桌面 4 列 / 手机 2 列 */}
      <section id="products" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
          <p className="mb-3 text-[11px] uppercase tracking-widest2 text-taupe">{t.section.eyebrow}</p>
          <h2 className="font-serif text-3xl font-light uppercase tracking-wide text-charcoal sm:text-4xl">{t.section.title}</h2>
          <p className="mt-4 text-sm font-light text-taupe">{t.section.hint}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} cta={t.cardCta} onOpen={() => setSelectedProduct(product)} />
          ))}
        </div>
      </section>

      {/* 工艺与承诺 */}
      <section id="story" className="border-y border-hairline bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="mb-3 text-[11px] uppercase tracking-widest2 text-taupe">{t.story.eyebrow}</p>
            <h2 className="font-serif text-3xl font-light text-charcoal sm:text-4xl">{t.story.title}</h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-taupe">{t.story.paragraph}</p>
          </div>
          <div className="grid gap-10 text-center md:grid-cols-3 lg:gap-14">
            {t.story.items.map((item, index) => (
              <div key={item.title} className="px-4">
                <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" viewBox="0 0 24 24">{pillarIcons[index]}</svg>
                </div>
                <h3 className="mb-2.5 font-serif text-xl text-charcoal">{item.title}</h3>
                <p className="text-xs font-light leading-relaxed text-taupe sm:text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 服务保障条 */}
      <section>
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-hairline px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.services.map((item) => (
            <div key={item.title} className="py-8 text-center md:px-8">
              <p className="font-serif text-lg text-charcoal">{item.title}</p>
              <p className="mt-2 text-xs font-light leading-6 text-taupe">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-hairline bg-pearl py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:px-8 md:flex-row md:text-left">
          <div>
            <p className="font-serif text-lg uppercase tracking-widest2 text-charcoal">
              {store.brandEn}
              {locale === "zh" && <span className="ml-3 tracking-[0.2em]">{store.brand}</span>}
            </p>
            <p className="mt-2 text-[11px] text-taupe">{t.footer.contactLabel}：{contactValue}</p>
          </div>
          <p className="text-[11px] text-taupe/80">{t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        labels={t.productModal}
        onClose={() => setSelectedProduct(null)}
        onConsult={consult}
        onBuy={() => {
          setSelectedProduct(null);
          setPurchaseOpen(true);
        }}
      />
      <PurchaseModal locale={locale} open={purchaseOpen} labels={t.purchase} onClose={() => setPurchaseOpen(false)} />
      <ChatWidget locale={locale} labels={t.chat} open={chatOpen} onOpenChange={setChatOpen} prefill={prefill} />
    </main>
  );
}
