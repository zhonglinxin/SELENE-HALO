"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Ui } from "@/i18n/ui";
import { contactLine } from "@/lib/format";

type Message = { id: number; role: "assistant" | "user"; text: string };
type Prefill = { text: string; token: number } | null;

type Props = {
  locale: Locale;
  labels: Ui["chat"];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefill: Prefill;
};

export default function ChatWidget({ locale, labels, open, onOpenChange, prefill }: Props) {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, role: "assistant", text: labels.greeting }]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState("");
  const [visitorId, setVisitorId] = useState("web-visitor");

  const idRef = useRef(1);
  const sendingRef = useRef(false);
  const handledPrefill = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let id = window.localStorage.getItem("moonstone-visitor");
    if (!id) {
      id = `visitor-${Math.random().toString(36).slice(2)}`;
      window.localStorage.setItem("moonstone-visitor", id);
    }
    setVisitorId(id);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, sending, open]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || sendingRef.current) return;

      sendingRef.current = true;
      setSending(true);
      setMessages((prev) => [...prev, { id: idRef.current++, role: "user", text: content }]);
      setInput("");

      const fallbackError = labels.networkError.replace("{contact}", contactLine(locale));
      try {
        const response = await fetch("/api/customer-service", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content, conversationId, visitorId, locale }),
        });
        const data = (await response.json()) as { answer?: string; conversationId?: string };
        setMessages((prev) => [
          ...prev,
          { id: idRef.current++, role: "assistant", text: data.answer || labels.emptyAnswer },
        ]);
        if (data.conversationId) setConversationId(data.conversationId);
      } catch {
        setMessages((prev) => [...prev, { id: idRef.current++, role: "assistant", text: fallbackError }]);
      } finally {
        sendingRef.current = false;
        setSending(false);
      }
    },
    [conversationId, visitorId, locale, labels],
  );

  useEffect(() => {
    if (open && prefill && handledPrefill.current !== prefill.token) {
      handledPrefill.current = prefill.token;
      void send(prefill.text);
    }
  }, [open, prefill, send]);

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-2xl text-pearl shadow-soft transition hover:scale-105 hover:bg-charcoal/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-charcoal/20"
      >
        <span className="-mt-1">☾</span>
        {!open && (
          <span className="absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-sm border border-hairline bg-pearl px-4 py-2 text-xs text-charcoal shadow-sm sm:block">
            {labels.title}
          </span>
        )}
      </button>

      {open && (
        <section
          aria-label="moonstone-chat"
          className="fixed bottom-24 right-5 z-40 flex h-[520px] max-h-[calc(100vh-8rem)] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-sm border border-hairline bg-pearl shadow-soft animate-pop-in max-sm:bottom-20 max-sm:left-4 max-sm:right-4 max-sm:h-[min(560px,calc(100vh-7rem))] max-sm:w-auto"
        >
          <div className="flex items-center gap-3 border-b border-hairline bg-white px-4 py-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-alabaster text-lg text-charcoal">
              ☾
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-charcoal">{labels.title}</p>
              <p className="truncate text-[11px] text-taupe">{labels.subtitle}</p>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => onOpenChange(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-taupe transition hover:bg-alabaster"
            >
              ×
            </button>
          </div>

          <div ref={listRef} className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-alabaster/50 px-4 py-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-charcoal text-pearl"
                      : "rounded-bl-sm border border-hairline bg-white text-charcoal shadow-sm"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <p className="rounded-2xl rounded-bl-sm border border-hairline bg-white px-4 py-3 text-taupe shadow-sm">
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-taupe/60" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-taupe/60 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-taupe/60 [animation-delay:300ms]" />
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-hairline bg-white px-3 pb-3 pt-2">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {labels.quick.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => void send(question)}
                  className="rounded-full border border-hairline bg-pearl px-3 py-1 text-xs text-charcoal transition hover:border-charcoal"
                >
                  {question}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={labels.placeholder}
                aria-label="message"
                className="min-w-0 flex-1 rounded-sm border border-hairline bg-pearl px-4 py-2.5 text-sm text-charcoal outline-none transition focus:border-charcoal"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="bg-charcoal px-4 py-2.5 text-sm text-pearl transition hover:bg-charcoal/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {labels.send}
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] text-taupe/70">{labels.footerNote}</p>
          </div>
        </section>
      )}
    </>
  );
}
