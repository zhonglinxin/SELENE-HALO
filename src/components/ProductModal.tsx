"use client";

import { useState } from "react";
import Modal from "./Modal";
import type { Ui } from "@/i18n/ui";
import type { LocalizedProduct } from "@/i18n/localized";

type Props = {
  product: LocalizedProduct | null;
  labels: Ui["productModal"];
  onClose: () => void;
  onConsult: (product: LocalizedProduct) => void;
  onBuy: () => void;
};

function Accordion({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-hairline">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-widest text-charcoal"
      >
        <span>{title}</span>
        <span className="text-base font-light text-taupe">{open ? "−" : "+"}</span>
      </button>
      <div className={`accordion-content ${open ? "open" : ""}`}>
        <div className="accordion-inner">
          <div className="pb-5 text-[13px] font-light leading-relaxed text-taupe">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** 弹窗主体：以商品 id 作 key，切换商品时图集与规格选择自动重置。 */
type DetailProps = Omit<Props, "product"> & { product: LocalizedProduct };

function ProductDetail({ product, labels, onClose, onConsult, onBuy }: DetailProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [skuIndex, setSkuIndex] = useState(() => Math.max(product.skus.findIndex((sku) => sku.stock !== "out"), 0));
  const sku = product.skus[skuIndex] ?? product.skus[0];
  const soldOut = sku.stock === "out";

  const buyButton = (compact: string) => (
    <button
      type="button"
      disabled={soldOut}
      onClick={onBuy}
      className={`shrink-0 bg-charcoal text-pearl transition hover:bg-charcoal/90 disabled:cursor-not-allowed disabled:opacity-40 ${compact}`}
    >
      {labels.buy}
    </button>
  );

  return (
    <div className="grid md:grid-cols-2">
      {/* 左：主图 + 缩略图 */}
      <div className="space-y-4 bg-alabaster p-4 sm:p-6">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline/70 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.gallery[imageIndex]} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {product.gallery.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setImageIndex(index)}
              aria-label={`${product.name} ${index + 1}`}
              className={`aspect-square overflow-hidden rounded-sm border transition ${index === imageIndex ? "border-charcoal" : "border-hairline hover:border-charcoal/40"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* 右：标题、价格、规格、购买、说明 */}
      <div className="flex flex-col p-6 sm:p-9">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-pearl/90 text-xl leading-none text-taupe transition hover:text-charcoal md:right-6 md:top-6"
        >
          ×
        </button>

        <p className="text-[11px] uppercase tracking-widest2 text-taupe">{product.code}</p>
        <h2 id="product-modal-title" className="mt-2 pr-10 font-serif text-3xl font-light leading-tight text-charcoal sm:text-4xl">
          {product.name}
        </h2>
        <p className="mt-2 text-sm font-light leading-relaxed text-taupe">{product.tagline}</p>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-5">
          <span className="text-2xl text-charcoal tracking-tight">{sku.priceDisplay}</span>
          <span className={sku.stock === "in" ? "text-xs font-medium text-forest" : sku.stock === "low" ? "text-xs font-medium text-ambermuted" : "text-xs font-medium text-taupe"}>
            {sku.stockLabel}
          </span>
        </div>

        <div className="mt-6">
          <p className="mb-2.5 text-[11px] uppercase tracking-widest text-taupe">{labels.variant}</p>
          <div className="flex flex-wrap gap-2">
            {product.skus.map((item, index) => {
              const selected = index === skuIndex;
              const out = item.stock === "out";
              return (
                <button
                  key={item.name}
                  type="button"
                  disabled={out}
                  onClick={() => setSkuIndex(index)}
                  className={`rounded-full border px-3.5 py-2 text-xs transition ${
                    out
                      ? "cursor-not-allowed border-hairline bg-alabaster text-taupe/50 line-through"
                      : selected
                        ? "border-charcoal bg-charcoal text-pearl"
                        : "border-hairline bg-pearl text-charcoal hover:border-charcoal"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
          {product.priceNote && <p className="mt-3 text-xs text-taupe">{product.priceNote}</p>}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {buyButton("flex-1 py-4 text-sm font-medium tracking-wide")}
          <button
            type="button"
            onClick={() => onConsult(product)}
            className="flex-1 border border-charcoal px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-charcoal transition hover:bg-charcoal hover:text-pearl"
          >
            {labels.consult}
          </button>
        </div>

        <div className="mt-8">
          <Accordion title={labels.material} defaultOpen>{product.material}</Accordion>
          <Accordion title={labels.specs}>
            <ul className="space-y-1.5">
              {product.specs.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </Accordion>
          <Accordion title={labels.highlights}>
            <ul className="space-y-1.5">
              {product.highlights.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </Accordion>
          <Accordion title={labels.certificate}>{product.certificate}</Accordion>
          <Accordion title={labels.shipping}>{product.shipping}</Accordion>
          <Accordion title={labels.care}>{product.care}</Accordion>
        </div>
      </div>

      {/* 手机端：底部吸附购买栏 */}
      <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-hairline bg-pearl/95 px-5 py-3.5 backdrop-blur md:hidden">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-taupe">{sku.name}</p>
          <p className="text-base font-medium text-charcoal">{sku.priceDisplay}</p>
        </div>
        {buyButton("px-5 py-3 text-xs font-medium tracking-wide")}
      </div>
    </div>
  );
}

export default function ProductModal({ product, labels, onClose, onConsult, onBuy }: Props) {
  return (
    <Modal open={Boolean(product)} onClose={onClose} labelledBy="product-modal-title">
      {product && (
        <ProductDetail key={product.id} product={product} labels={labels} onClose={onClose} onConsult={onConsult} onBuy={onBuy} />
      )}
    </Modal>
  );
}
