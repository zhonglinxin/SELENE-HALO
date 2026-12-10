"use client";

import { useEffect, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy?: string;
  size?: "wide" | "small";
};

export default function Modal({ open, onClose, children, labelledBy, size = "wide" }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-charcoal/50 backdrop-blur-[2px]" />
      <div
        className={`relative z-10 max-h-[92vh] w-full animate-pop-in overflow-y-auto rounded-sm border border-hairline bg-pearl shadow-soft ${
          size === "small" ? "max-w-md" : "max-w-5xl"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
