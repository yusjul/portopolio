import { NextResponse } from "next/server";
import { appendAiChatLog, detectNeedsReview } from "@/lib/ai-learning";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      source?: unknown;
      question?: unknown;
      reply?: unknown;
      provider?: unknown;
      intentId?: unknown;
    };

    const question = typeof body.question === "string" ? body.question.trim() : "";
    const reply = typeof body.reply === "string" ? body.reply.trim() : "";
    if (!question || !reply) {
      return NextResponse.json({ error: "Payload tidak lengkap." }, { status: 400 });
    }

    const source = body.source === "yusjul.xyz" ? "yusjul.xyz" : "porto.yusjul.xyz";
    const provider = typeof body.provider === "string" ? body.provider : "template";
    const intentId = typeof body.intentId === "string" ? body.intentId : undefined;

    await appendAiChatLog({
      source,
      question,
      reply,
      provider,
      needsReview: detectNeedsReview(reply, intentId),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
