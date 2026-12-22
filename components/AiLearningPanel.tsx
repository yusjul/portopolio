"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Pencil,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { AiChatLogItem, AiKnowledgeItem } from "@/lib/ai-learning";

export function AiLearningPanel() {
  const [knowledge, setKnowledge] = useState<AiKnowledgeItem[]>([]);
  const [logs, setLogs] = useState<AiChatLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string>("");
  const [logFilter, setLogFilter] = useState<"all" | "review">("all");

  // Knowledge editor form state
  const [editId, setEditId] = useState<string | null>(null);
  const [fromLogId, setFromLogId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3200);
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-admin", { cache: "no-store" });
      if (!res.ok) throw new Error("Gagal memuat data AI");
      const data = (await res.json()) as {
        knowledge?: AiKnowledgeItem[];
        logs?: AiChatLogItem[];
      };
      setKnowledge(Array.isArray(data.knowledge) ? data.knowledge : []);
      setLogs(Array.isArray(data.logs) ? data.logs : []);
    } catch {
      setNotice("Gagal memuat data AI Learning.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/ai-admin", { cache: "no-store" });
        if (!res.ok) throw new Error("Gagal memuat data AI");
        const data = (await res.json()) as {
          knowledge?: AiKnowledgeItem[];
          logs?: AiChatLogItem[];
        };
        if (!cancelled) {
          setKnowledge(Array.isArray(data.knowledge) ? data.knowledge : []);
          setLogs(Array.isArray(data.logs) ? data.logs : []);
        }
      } catch {
        if (!cancelled) setNotice("Gagal memuat data AI Learning.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const resetForm = () => {
    setEditId(null);
    setFromLogId(null);
    setQuestion("");
    setAnswer("");
  };

  const handleSaveKnowledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim() || saving) return;

    setSaving(true);
    try {
      const res = await fetch("/api/ai-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_knowledge",
          id: editId || undefined,
          fromLogId: fromLogId || undefined,
          question: question.trim(),
          answer: answer.trim(),
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan");
      const data = (await res.json()) as {
        knowledge: AiKnowledgeItem[];
        logs?: AiChatLogItem[];
      };
      setKnowledge(data.knowledge);
      if (data.logs) setLogs(data.logs);
      resetForm();
      flashNotice("Pengetahuan AI resmi disimpan & langsung aktif di porto.yusjul.xyz + yusjul.xyz.");
    } catch {
      flashNotice("Gagal menyimpan pengetahuan AI.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteKnowledge = async (id: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/ai-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_knowledge", id }),
      });
      if (!res.ok) throw new Error("Gagal menghapus");
      const data = (await res.json()) as { knowledge: AiKnowledgeItem[] };
      setKnowledge(data.knowledge);
      if (editId === id) resetForm();
      flashNotice("Pengetahuan AI dihapus.");
    } catch {
      flashNotice("Gagal menghapus pengetahuan AI.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLog = async (id: string) => {
    try {
      const res = await fetch("/api/ai-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_log", id }),
      });
      if (!res.ok) throw new Error("Gagal menghapus log");
      const data = (await res.json()) as { logs: AiChatLogItem[] };
      setLogs(data.logs);
    } catch {
      flashNotice("Gagal menghapus log.");
    }
  };

  const handleClearLogs = async () => {
    if (!window.confirm("Hapus semua riwayat chat pengunjung?")) return;
    try {
      const res = await fetch("/api/ai-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "clear_logs" }),
      });
      if (!res.ok) throw new Error("Gagal membersihkan log");
      setLogs([]);
      flashNotice("Semua riwayat chat dibersihkan.");
    } catch {
      flashNotice("Gagal membersihkan log.");
    }
  };

  const promoteLog = (log: AiChatLogItem) => {
    setEditId(null);
    setFromLogId(log.id);
    setQuestion(log.question);
    setAnswer(log.reply);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reviewCount = useMemo(
    () => logs.filter((l) => l.needsReview).length,
    [logs]
  );

  const visibleLogs = useMemo(
    () => (logFilter === "review" ? logs.filter((l) => l.needsReview) : logs),
    [logs, logFilter]
  );

  return (
    <div className="space-y-8">
      {/* Header & Security Notice */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-rule pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Human-in-the-Loop · Auto-Sensor PII</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            AI Learning &amp; Knowledge Base
          </h1>
          <p className="text-xs text-ink-muted max-w-2xl">
            Kelola pengetahuan resmi <strong>Yusjul AI</strong> untuk <code>porto.yusjul.xyz</code> dan{" "}
            <code>yusjul.xyz</code>. Riwayat chat pengunjung otomatis disensor (maks. 100 log terbaru) dan hanya masuk ke otak AI setelah Anda setujui di sini.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchAll()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 border border-rule bg-sheet px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Muat Ulang</span>
        </button>
      </div>

      {notice && (
        <div className="border border-signal/40 bg-sheet px-4 py-3 text-xs text-ink flex items-center gap-2">
          <Check className="h-4 w-4 text-signal shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* 1. Knowledge Base Editor + List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form */}
        <form
          onSubmit={handleSaveKnowledge}
          className="lg:col-span-5 border border-rule bg-sheet p-5 space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-signal" />
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink font-semibold">
                {editId
                  ? "Edit Pengetahuan AI"
                  : fromLogId
                    ? "Setujui dari Riwayat Chat"
                    : "Tambah Pengetahuan Resmi"}
              </h2>
            </div>
            {(editId || fromLogId) && (
              <button
                type="button"
                onClick={resetForm}
                className="text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Batal edit"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Pertanyaan / Topik Pengunjung
            </label>
            <input
              type="text"
              required
              maxLength={260}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Contoh: Apakah Yusjul menerima jasa maintenance bulanan?"
              className="w-full border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-signal focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Jawaban Resmi (Disetujui Admin)
            </label>
            <textarea
              required
              rows={4}
              maxLength={800}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Tulis fakta resmi yang harus dijadikan patokan Yusjul AI..."
              className="w-full border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-signal focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-paper hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>
              {saving
                ? "Menyimpan..."
                : editId
                  ? "Simpan Perubahan"
                  : "Simpan ke Knowledge Base"}
            </span>
          </button>
        </form>

        {/* Approved Knowledge List */}
        <div className="lg:col-span-7 border border-rule bg-sheet p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink font-semibold">
              Knowledge Base Aktif ({knowledge.length})
            </h2>
            <span className="font-mono text-[10.5px] text-ink-muted">
              Otomatis dibaca oleh porto.yusjul.xyz &amp; yusjul.xyz
            </span>
          </div>

          {loading ? (
            <p className="text-xs text-ink-muted py-6 text-center">Memuat...</p>
          ) : knowledge.length === 0 ? (
            <p className="text-xs text-ink-muted py-6 text-center">
              Belum ada pengetahuan tambahan. Tambahkan dari form di sebelah kiri atau pilih dari Riwayat Chat di bawah.
            </p>
          ) : (
            <div className="divide-y divide-rule max-h-[380px] overflow-y-auto pr-1">
              {knowledge.map((item) => (
                <div key={item.id} className="py-3.5 first:pt-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-ink">{item.question}</p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditId(item.id);
                          setFromLogId(null);
                          setQuestion(item.question);
                          setAnswer(item.answer);
                        }}
                        className="p-1.5 border border-rule text-ink-secondary hover:text-ink cursor-pointer"
                        title="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteKnowledge(item.id)}
                        className="p-1.5 border border-rule text-ink-secondary hover:text-red-500 cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed whitespace-pre-line">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. Visitor Chat Logs (PII-Redacted, Rolling 100) */}
      <div className="border border-rule bg-sheet p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rule pb-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink font-semibold">
              Riwayat Chat Pengunjung ({logs.length}/100)
            </h2>
            <div className="inline-flex border border-rule text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setLogFilter("all")}
                className={`px-2.5 py-1 cursor-pointer ${
                  logFilter === "all"
                    ? "bg-ink text-paper"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Semua ({logs.length})
              </button>
              <button
                type="button"
                onClick={() => setLogFilter("review")}
                className={`px-2.5 py-1 cursor-pointer ${
                  logFilter === "review"
                    ? "bg-ink text-paper"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Perlu Ditinjau ({reviewCount})
              </button>
            </div>
          </div>

          {logs.length > 0 && (
            <button
              type="button"
              onClick={() => void handleClearLogs()}
              className="inline-flex items-center gap-1.5 border border-rule px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted hover:text-red-500 hover:border-red-500/40 cursor-pointer self-start sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Bersihkan Log</span>
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-xs text-ink-muted py-6 text-center">Memuat riwayat...</p>
        ) : visibleLogs.length === 0 ? (
          <p className="text-xs text-ink-muted py-6 text-center">
            {logFilter === "review"
              ? "Tidak ada pertanyaan yang ditandai perlu ditinjau."
              : "Belum ada riwayat chat pengunjung yang tercatat."}
          </p>
        ) : (
          <div className="divide-y divide-rule">
            {visibleLogs.map((log) => (
              <div key={log.id} className="py-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                    <span className="border border-rule bg-mat px-2 py-0.5 text-ink">
                      {log.source}
                    </span>
                    <span className="border border-rule px-2 py-0.5 text-ink-muted">
                      {log.provider}
                    </span>
                    {log.needsReview && (
                      <span className="border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-amber-600 dark:text-amber-300">
                        Perlu Ditinjau
                      </span>
                    )}
                    <span className="text-ink-muted">
                      {new Date(log.createdAt).toLocaleString("id-ID")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => promoteLog(log)}
                      className="inline-flex items-center gap-1 border border-signal/40 bg-mat px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-signal hover:opacity-85 cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Jadikan Pengetahuan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteLog(log.id)}
                      className="p-1.5 border border-rule text-ink-muted hover:text-red-500 cursor-pointer"
                      title="Hapus log"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-sm font-medium text-ink">
                  Q: {log.question}
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed whitespace-pre-line">
                  A: {log.reply}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
