"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";
import type { Locale } from "@/i18n/config";
import type { Ui } from "@/i18n/ui";
import { store } from "@/data/store";

type Props = {
  locale: Locale;
  open: boolean;
  labels: Ui["purchase"];
  onClose: () => void;
};

export default function PurchaseModal({ locale, open, labels, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const isZh = locale === "zh";
  const contactValue = isZh ? store.wechatId : store.contactEmail;
  const contactLabel = isZh ? labels.wechatLabel : labels.emailLabel;

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  async function copyContact() {
    try {
      await navigator.clipboard.writeText(contactValue);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = contactValue;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="purchase-modal-title" size="small">
      <div className="relative p-7 text-center sm:p-9">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-xl leading-none text-taupe transition hover:text-charcoal"
        >
          ×
        </button>

        <p className="text-[11px] uppercase tracking-widest2 text-taupe">{labels.eyebrow}</p>
        <h2 id="purchase-modal-title" className="mt-3 font-serif text-3xl font-light text-charcoal">{labels.title}</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm font-light leading-6 text-taupe">{labels.intro}</p>

        {isZh ? (
          <div className="mx-auto mt-7 w-fit rounded-sm border border-hairline bg-white p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={store.wechatQr} alt="WeChat QR" className="h-48 w-48 object-contain" />
          </div>
        ) : (
          <div className="mx-auto mt-7 flex h-48 w-48 items-center justify-center rounded-sm border border-hairline bg-alabaster p-6 text-center">
            <span className="text-xs leading-6 text-taupe">{labels.paypalComing}</span>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 border border-hairline px-4 py-3">
          <span className="text-xs uppercase tracking-widest text-taupe">{contactLabel}</span>
          <span className="select-all text-sm font-medium text-charcoal">{contactValue}</span>
          <button
            type="button"
            onClick={copyContact}
            className="bg-charcoal px-4 py-2 text-[11px] uppercase tracking-widest text-pearl transition hover:bg-charcoal/90"
          >
            {copied ? labels.copied : labels.copy}
          </button>
        </div>

        <div className="mt-7 space-y-2 border-t border-hairline pt-6 text-left text-[13px] font-light text-taupe">
          {labels.steps.map((step) => <p key={step}>{step}</p>)}
        </div>
        <p className="mt-5 text-[11px] text-taupe/70">{labels.note}</p>
      </div>
    </Modal>
  );
}
