import { NextRequest, NextResponse } from "next/server";
import { answerRules, buildKnowledgeText } from "@/lib/knowledge";
import { detectMessageLocale, resolveLocale } from "@/lib/locale-detect";
import { answerLocally, isDiscountRequest, isOutOfScope, refuseDiscount } from "@/lib/local-responder";

export const runtime = "nodejs";

type Payload = {
  message?: unknown;
  /** 规格书中的请求字段名，等价于 message */
  query?: unknown;
  conversationId?: unknown;
  visitorId?: unknown;
  /** 规格书中的请求字段名，等价于 visitorId */
  user?: unknown;
  locale?: unknown;
};

type DifyEvent = {
  event?: string;
  answer?: string;
  conversation_id?: string;
  message?: string;
};

export async function POST(request: NextRequest) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }

  const rawMessage = typeof payload.message === "string" ? payload.message : typeof payload.query === "string" ? payload.query : "";
  const message = rawMessage.trim();
  if (!message || message.length > 500) {
    return NextResponse.json({ error: "message must be 1-500 chars" }, { status: 400 });
  }

  const conversationId = typeof payload.conversationId === "string" ? payload.conversationId : "";
  const rawVisitorId = typeof payload.visitorId === "string" ? payload.visitorId : typeof payload.user === "string" ? payload.user : "";
  const visitorId = rawVisitorId || "web-visitor";
  const pageLocale = resolveLocale(payload.locale);
  // 回复语言跟随用户实际输入，而不是页面语言。
  const locale = detectMessageLocale(message, pageLocale);

  // 越界问题与私下打折：不交给模型自由发挥，直接按店内规则拒答。
  if (isOutOfScope(message, locale) || isDiscountRequest(message, locale)) {
    return NextResponse.json({ answer: answerLocally(message, locale), source: "local", conversationId });
  }

  const apiKey = process.env.DIFY_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ answer: answerLocally(message, locale), source: "local", conversationId });
  }

  const difyApiUrl = process.env.DIFY_API_URL?.trim();
  const baseUrl = (process.env.DIFY_API_BASE_URL || "https://api.dify.ai/v1").replace(/\/$/, "");
  const endpoint = difyApiUrl || `${baseUrl}/chat-messages`;
  const query = `【STORE KNOWLEDGE】\n${buildKnowledgeText(locale)}\n\n【RULES】\n${answerRules()}\n\n【CUSTOMER】${message}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {},
        query,
        conversation_id: conversationId,
        user: visitorId,
        // 这个 Dify 应用是 Agent App，只支持 streaming（blocking 会返回 400）。
        response_mode: "streaming",
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Dify returned error", response.status, await response.text());
      return NextResponse.json({ answer: answerLocally(message, locale), source: "local", conversationId });
    }

    // 解析 SSE：Agent App 用 agent_message，普通 Chatbot 用 message，逐段拼 answer。
    const reader = response.body?.getReader();
    if (!reader) throw new Error("Dify returned no response body");

    const decoder = new TextDecoder();
    let buffer = "";
    let answer = "";
    let difyConversationId = "";
    let streamError = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const raw = trimmed.slice(5).trim();
        if (!raw || raw === "[DONE]") continue;
        let event: DifyEvent;
        try {
          event = JSON.parse(raw) as DifyEvent;
        } catch {
          continue;
        }
        if (event.conversation_id) difyConversationId = event.conversation_id;
        if (event.event === "message" || event.event === "agent_message") {
          if (typeof event.answer === "string") answer += event.answer;
        } else if (event.event === "error") {
          streamError = event.message || "Dify stream error";
        }
      }
    }

    if (streamError) throw new Error(streamError);
    answer = answer.trim();

    // 模型只要正面提到折扣，一律用标准拒答覆盖；否定句（can't / no discount / 统一价）才放行。
    const discountMention = /discount|remise|rabais|rabatt|descuento|sconto|打折|折扣|便宜点|低价/i.test(answer);
    const refusalMention =
      /can't|cannot|can not|won't|will not|don't|do not|no discount|no private|not offer|not able|refuse|fixed|不能|不可以|不支持|拒绝|统一价|没有折扣/i.test(
        answer
      );
    const risky = discountMention && !refusalMention;

    let source: "dify" | "local" = "dify";
    if (!answer) {
      answer = answerLocally(message, locale);
      source = "local";
    } else if (risky) {
      answer = refuseDiscount(locale);
      source = "local";
    }

    return NextResponse.json({
      answer,
      source,
      conversationId: difyConversationId || conversationId,
    });
  } catch (error) {
    console.error("Dify call failed", error);
    return NextResponse.json({ answer: answerLocally(message, locale), source: "local", conversationId });
  } finally {
    clearTimeout(timer);
  }
}
