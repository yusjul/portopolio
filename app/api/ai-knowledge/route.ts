import { NextResponse } from "next/server";
import { getAiKnowledge } from "@/lib/ai-learning";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const knowledge = await getAiKnowledge();
    return NextResponse.json(
      { knowledge },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return NextResponse.json({ knowledge: [] }, { status: 200 });
  }
}
