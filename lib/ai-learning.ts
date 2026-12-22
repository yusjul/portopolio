import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { get, put } from "@vercel/blob";

export interface AiKnowledgeItem {
  id: string;
  question: string;
  answer: string;
  updatedAt: string;
}

export interface AiChatLogItem {
  id: string;
  source: "porto.yusjul.xyz" | "yusjul.xyz";
  question: string;
  reply: string;
  provider: string;
  needsReview: boolean;
  createdAt: string;
}

const KNOWLEDGE_BLOB_PATH = "cms/ai-knowledge.json";
const LOGS_BLOB_PATH = "cms/ai-chat-logs.json";
const LOCAL_KNOWLEDGE_PATH = path.join(process.cwd(), "data", "ai-knowledge.json");
const LOCAL_LOGS_PATH = path.join(process.cwd(), "data", "ai-chat-logs.json");

const MAX_KNOWLEDGE_ITEMS = 150;
const MAX_CHAT_LOGS = 100;

function hasVercelBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/**
 * Redacts personal/sensitive data (emails, phone numbers, long numeric IDs/OTP/bank accounts)
 * before storing visitor chat logs.
 */
export function redactPii(raw: string): string {
  return String(raw || "")
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[email disensor]")
    .replace(/(?:\+?62|0)\s*8[\d\s-]{7,14}/g, "[nomor disensor]")
    .replace(/\b\d{8,}\b/g, "[angka disensor]")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectNeedsReview(reply: string, intentId?: string): boolean {
  if (intentId === "fallback") return true;
  const low = String(reply || "").toLowerCase();
  return (
    low.includes("belum ada info") ||
    low.includes("belum tahu") ||
    low.includes("belum punya jawaban") ||
    low.includes("belum memiliki jawaban") ||
    low.includes("belum ada tarif")
  );
}

async function readJsonStore<T>(blobPath: string, localPath: string, fallback: T): Promise<T> {
  if (hasVercelBlob()) {
    try {
      const result = await get(blobPath, {
        access: "public",
        useCache: false,
      });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        return JSON.parse(text) as T;
      }
    } catch {
      // Not created yet or transient blob error
    }
    return fallback;
  }

  try {
    const raw = await fs.readFile(localPath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonStore(blobPath: string, localPath: string, data: unknown): Promise<void> {
  const payload = JSON.stringify(data, null, 2);
  if (hasVercelBlob()) {
    await put(blobPath, payload, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 0,
    });
    return;
  }

  await fs.mkdir(path.dirname(localPath), { recursive: true });
  await fs.writeFile(localPath, payload, "utf8");
}

function normalizeKnowledge(raw: unknown): AiKnowledgeItem[] {
  if (!Array.isArray(raw)) return [];
  const out: AiKnowledgeItem[] = [];
  for (const item of raw.slice(0, MAX_KNOWLEDGE_ITEMS)) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const question = typeof obj.question === "string" ? obj.question.trim().slice(0, 260) : "";
    const answer = typeof obj.answer === "string" ? obj.answer.trim().slice(0, 800) : "";
    if (!question || !answer) continue;
    out.push({
      id:
        typeof obj.id === "string" && obj.id.trim()
          ? obj.id.trim()
          : `kb_${crypto.randomBytes(6).toString("hex")}`,
      question,
      answer,
      updatedAt:
        typeof obj.updatedAt === "string" && obj.updatedAt
          ? obj.updatedAt
          : new Date().toISOString(),
    });
  }
  return out;
}

function normalizeLogs(raw: unknown): AiChatLogItem[] {
  if (!Array.isArray(raw)) return [];
  const out: AiChatLogItem[] = [];
  for (const item of raw.slice(0, MAX_CHAT_LOGS)) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const question = typeof obj.question === "string" ? obj.question.trim().slice(0, 300) : "";
    const reply = typeof obj.reply === "string" ? obj.reply.trim().slice(0, 500) : "";
    if (!question) continue;
    out.push({
      id:
        typeof obj.id === "string" && obj.id.trim()
          ? obj.id.trim()
          : `log_${crypto.randomBytes(6).toString("hex")}`,
      source: obj.source === "yusjul.xyz" ? "yusjul.xyz" : "porto.yusjul.xyz",
      question,
      reply,
      provider: typeof obj.provider === "string" ? obj.provider.slice(0, 24) : "template",
      needsReview: Boolean(obj.needsReview),
      createdAt:
        typeof obj.createdAt === "string" && obj.createdAt
          ? obj.createdAt
          : new Date().toISOString(),
    });
  }
  return out;
}

export async function getAiKnowledge(): Promise<AiKnowledgeItem[]> {
  const raw = await readJsonStore<unknown>(KNOWLEDGE_BLOB_PATH, LOCAL_KNOWLEDGE_PATH, []);
  return normalizeKnowledge(raw);
}

export async function saveAiKnowledge(items: AiKnowledgeItem[]): Promise<AiKnowledgeItem[]> {
  const cleaned = normalizeKnowledge(items);
  await writeJsonStore(KNOWLEDGE_BLOB_PATH, LOCAL_KNOWLEDGE_PATH, cleaned);
  return cleaned;
}

export async function getAiChatLogs(): Promise<AiChatLogItem[]> {
  const raw = await readJsonStore<unknown>(LOGS_BLOB_PATH, LOCAL_LOGS_PATH, []);
  return normalizeLogs(raw);
}

export async function appendAiChatLog(input: {
  source: "porto.yusjul.xyz" | "yusjul.xyz";
  question: string;
  reply: string;
  provider: string;
  needsReview: boolean;
}): Promise<void> {
  const safeQuestion = redactPii(input.question).slice(0, 300);
  const safeReply = redactPii(input.reply).slice(0, 500);
  if (!safeQuestion) return;

  const existing = await getAiChatLogs();
  const nextEntry: AiChatLogItem = {
    id: `log_${crypto.randomBytes(6).toString("hex")}`,
    source: input.source,
    question: safeQuestion,
    reply: safeReply,
    provider: input.provider.slice(0, 24),
    needsReview: input.needsReview,
    createdAt: new Date().toISOString(),
  };

  const updated = [nextEntry, ...existing].slice(0, MAX_CHAT_LOGS);
  await writeJsonStore(LOGS_BLOB_PATH, LOCAL_LOGS_PATH, updated);
}

export async function deleteAiChatLog(id: string): Promise<AiChatLogItem[]> {
  const existing = await getAiChatLogs();
  const filtered = existing.filter((item) => item.id !== id);
  await writeJsonStore(LOGS_BLOB_PATH, LOCAL_LOGS_PATH, filtered);
  return filtered;
}

export async function clearAiChatLogs(): Promise<void> {
  await writeJsonStore(LOGS_BLOB_PATH, LOCAL_LOGS_PATH, []);
}
