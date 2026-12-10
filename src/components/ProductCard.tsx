"use client";

import type { LocalizedProduct } from "@/i18n/localized";

export default function ProductCard({
  product,
  cta,
  onOpen,
}: {
  product: LocalizedProduct;
  cta: string;
  onOpen: () => void;
}) {
  return (
    <button type="button" onClick={onOpen} className="group flex h-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/40">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline/70 bg-alabaster">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-pearl/90 px-2.5 py-1 text-[10px] uppercase tracking-widest text-charcoal backdrop-blur-sm">
          {product.label}
        </span>
        <div className="absolute inset-x-0 bottom-0 hidden p-3 opacity-0 transition duration-300 group-hover:opacity-100 sm:block">
          <div className="rounded-sm bg-pearl/95 py-2.5 text-center text-[10px] uppercase tracking-widest2 text-charcoal">{cta}</div>
        </div>
      </div>
      <h3 className="mt-4 font-serif text-lg leading-snug text-charcoal transition group-hover:opacity-70 sm:text-xl">{product.name}</h3>
      <p className="mt-1 text-xs tracking-wide text-taupe">{product.priceLine}</p>
    </button>
  );
}
