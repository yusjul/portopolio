import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  clearAiChatLogs,
  deleteAiChatLog,
  getAiChatLogs,
  getAiKnowledge,
  saveAiKnowledge,
  type AiKnowledgeItem,
} from "@/lib/ai-learning";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [knowledge, logs] = await Promise.all([
    getAiKnowledge(),
    getAiChatLogs(),
  ]);

  return NextResponse.json(
    { knowledge, logs },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      action?: string;
      id?: string;
      question?: string;
      answer?: string;
      fromLogId?: string;
    };

    if (body.action === "save_knowledge") {
      const question = typeof body.question === "string" ? body.question.trim() : "";
      const answer = typeof body.answer === "string" ? body.answer.trim() : "";
      if (!question || !answer) {
        return NextResponse.json(
          { error: "Pertanyaan dan jawaban wajib diisi." },
          { status: 400 }
        );
      }

      const existing = await getAiKnowledge();
      const now = new Date().toISOString();
      let updated: AiKnowledgeItem[];

      if (body.id) {
        updated = existing.map((item) =>
          item.id === body.id ? { ...item, question, answer, updatedAt: now } : item
        );
      } else {
        const newItem: AiKnowledgeItem = {
          id: `kb_${Date.now().toString(36)}`,
          question,
          answer,
          updatedAt: now,
        };
        updated = [newItem, ...existing];
      }

      const saved = await saveAiKnowledge(updated);

      // Optionally remove promoted log item if requested
      const logs = body.fromLogId
        ? await deleteAiChatLog(body.fromLogId)
        : await getAiChatLogs();

      return NextResponse.json({ ok: true, knowledge: saved, logs });
    }

    if (body.action === "delete_knowledge" && body.id) {
      const existing = await getAiKnowledge();
      const saved = await saveAiKnowledge(
        existing.filter((item) => item.id !== body.id)
      );
      return NextResponse.json({ ok: true, knowledge: saved });
    }

    if (body.action === "delete_log" && body.id) {
      const logs = await deleteAiChatLog(body.id);
      return NextResponse.json({ ok: true, logs });
    }

    if (body.action === "clear_logs") {
      await clearAiChatLogs();
      return NextResponse.json({ ok: true, logs: [] });
    }

    return NextResponse.json({ error: "Aksi tidak dikenali." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
