import { NextResponse } from "next/server";
import templatesData from "@/data/yusjul-ai-templates.json";

export interface ChatAction {
  label: string;
  href: string;
  type: "scroll" | "external";
}

interface TemplateIntent {
  id: string;
  priority?: number;
  keywords: string[];
  reply: string;
  actions?: ChatAction[];
  suggestions?: string[];
}

interface TemplatesPayload {
  intents: TemplateIntent[];
  fallback: {
    id: string;
    reply: string;
    actions?: ChatAction[];
    suggestions?: string[];
  };
}

const templates = templatesData as TemplatesPayload;

function matchTemplate(message: string, intentId?: string) {
  if (intentId) {
    const exact = templates.intents.find((intent) => intent.id === intentId);
    if (exact) {
      return {
        intentId: exact.id,
        reply: exact.reply,
        actions: exact.actions ?? [],
        suggestions: exact.suggestions ?? [],
      };
    }
  }

  const normalized = message
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) {
    return {
      intentId: templates.fallback.id,
      reply: templates.fallback.reply,
      actions: templates.fallback.actions ?? [],
      suggestions: templates.fallback.suggestions ?? [],
    };
  }

  const tokenList = normalized.split(" ");
  const tokens = new Set(tokenList);
  let bestIntent: TemplateIntent | null = null;
  let bestScore = 0;

  for (const intent of templates.intents) {
    let score = 0;
    const priorityBoost = intent.priority ?? 1;

    for (const rawKeyword of intent.keywords) {
      const keyword = rawKeyword.toLowerCase().trim();
      if (!keyword) continue;

      if (keyword.includes(" ")) {
        if (normalized.includes(keyword)) {
          score += 4.2 * priorityBoost;
        }
      } else if (tokens.has(keyword)) {
        const specificity = Math.min(1.8, keyword.length * 0.14);
        score += (2.5 + specificity) * priorityBoost;
      } else if (
        keyword.length >= 5 &&
        tokenList.some((token) => token.startsWith(keyword))
      ) {
        score += 1.6 * priorityBoost;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore > 0) {
    return {
      intentId: bestIntent.id,
      reply: bestIntent.reply,
      actions: bestIntent.actions ?? [],
      suggestions: bestIntent.suggestions ?? [],
    };
  }

  return {
    intentId: templates.fallback.id,
    reply: templates.fallback.reply,
    actions: templates.fallback.actions ?? [],
    suggestions: templates.fallback.suggestions ?? [],
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: unknown;
      intentId?: unknown;
    };

    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
    const rawIntentId =
      typeof body.intentId === "string" ? body.intentId.trim() : undefined;

    if (!rawMessage && !rawIntentId) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const safeMessage = rawMessage.slice(0, 400);
    const result = matchTemplate(safeMessage, rawIntentId);

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
