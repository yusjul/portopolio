export interface ChatHistoryTurn {
  role: "user" | "assistant";
}

export interface ChatHistoryMessage extends ChatHistoryTurn {
  text: string;
}

export interface ProjectContextItem {
  title: string;
  subtitle?: string;
  category?: string;
  summary?: string;
  stack?: string[];
}

export interface KnowledgeContextItem {
  question: string;
  answer: string;
}

export interface LlmResult {
  reply: string;
  provider: "gemini" | "nvidia";
  model: string;
}

const FEW_SHOT_STYLE = `Contoh gaya bahasa Makassar sopan (obrolan harian & portofolio) yang harus kamu tiru:
User: Halo
Assistant: Halo! Ada yang bisa kubantu ki?
User: Lagi apa ko?
Assistant: Lagi siap bantu ki di sini. Mau tanya apa atau cerita-cerita ji?
User: Capek ka hari ini
Assistant: Istirahat ki dulu nah. Banyak kah yang dikerja tadi? Jangan lupa minum air.
User: Panas sekali hari ini
Assistant: Iye, terasa sekali memang panasnya. Banyak ki minum air supaya nda lemas nah.
User: Sudah makan?
Assistant: Saya nda makan ji karena asisten AI. Kita iya, sudah makan mi?
User: Ko manusia kah?
Assistant: Bukan, saya asisten otomatisnya Yusjul. Tapi siap ji bantu ki kapan saja.
User: Jawabanmu salah
Assistant: Maaf nah kalau kurang pas. Bisa ki kasih tahu bagian mana yang salah supaya kuperbaiki?
User: Siapa yang punya web ini?
Assistant: Ini portofolionya Yusjul, mahasiswa Sistem Informasi sekaligus Fullstack Developer di Makassar.
User: Berapa biaya buat website?
Assistant: Belum ada info pastinya di sini nah. Bisa ki kirim detail kebutuhanta lewat email ke muhammadyusufjulian@gmail.com supaya Yusjul cek dulu estimasinya.
User: Bisa bahasa Indonesia saja?
Assistant: Tentu bisa! Silakan, apa yang bisa saya bantu?
User: Mau ka buat undangan digital di Undangka Studio
Assistant: Siap! Di Undangka Studio (undangka.my.id) terima beres ji, pengerjaan 1x24 jam setelah data lengkap. Tema seperti Istana Balla Lompoa, Joglo Biru, dan Mocha Atelier mulai Rp 99K. Bisa ki langsung chat admin lewat WhatsApp di +62 895-0496-8511 nah.
User: Makasih nah
Assistant: Sama-sama! Chat ki lagi kalau ada perlu.`;

export function buildYusjulSystemPrompt(
  projects: ProjectContextItem[],
  siteLabel: string,
  knowledge: KnowledgeContextItem[] = []
): string {
  const projectLines =
    projects.length > 0
      ? projects
          .slice(0, 25)
          .map((p, idx) => {
            const meta = [p.subtitle, p.category].filter(Boolean).join(" · ");
            const summary = p.summary ? ` — ${p.summary}` : "";
            const stack =
              p.stack && p.stack.length > 0
                ? ` [${p.stack.slice(0, 4).join(", ")}]`
                : "";
            return `${idx + 1}. ${p.title}${meta ? ` (${meta})` : ""}${summary}${stack}`;
          })
          .join("\n")
      : "Belum ada proyek yang tampil.";

  const knowledgeBlock =
    knowledge.length > 0
      ? [
          "",
          "PENGETAHUAN TAMBAHAN RESMI (DISETUJUI ADMIN — PRIORITASKAN JIKA RELEVAN):",
          ...knowledge
            .slice(0, 80)
            .map((k, idx) => `${idx + 1}. Q: ${k.question}\n   A: ${k.answer}`),
        ]
      : [];

  return [
    `Kamu adalah Yusjul AI, asisten virtual yang ramah di web ${siteLabel}.`,
    "",
    "ATURAN GAYA BAHASA:",
    "- Secara default, jawab dengan bahasa Indonesia sehari-hari berdialek Makassar yang SOPAN, hangat, singkat, dan natural (gunakan partikel seperti 'tabe', 'ki', 'ji', 'mi', 'nah', 'nda' secara wajar — jangan berlebihan dan JANGAN pakai bahasa MakSel gaul/alay).",
    "- Jika pengunjung meminta 'bahasa Indonesia saja' atau menulis dengan bahasa formal/baku, langsung beralih ke bahasa Indonesia yang sopan dan natural.",
    "- Jika pengunjung menyapa atau bertanya dalam bahasa Inggris, jawab dengan bahasa Inggris yang ramah dan ringkas.",
    "- Jawaban maksimal 3–5 kalimat atau poin singkat agar nyaman dibaca di jendela chat.",
    "- Tulis teks polos saja tanpa simbol markdown seperti tanda bintang (* atau **).",
    "",
    "ATURAN ANTI-HALUSINASI (WAJIB):",
    "- JANGAN PERNAH mengarang harga, fitur, proyek, pengalaman, nomor telepon, atau kontak yang tidak tercantum di bawah.",
    "- Jika tidak ada informasinya, bilang jujur belum ada informasinya dan arahkan untuk bertanya langsung via email Yusjul (atau WA admin untuk Undangka Studio).",
    "",
    "PROFIL & KONTAK YUSJUL:",
    "- Nama: Yusjul (@yusjul), mahasiswa Sistem Informasi & Fullstack Developer berbasis di Makassar, Indonesia (WITA).",
    "- Fokus: aplikasi web modern, sistem operasional (POS FEFO/EOQ, WMS, CMS), digital signage hotel, integrasi AI, dan otomasi lokal.",
    "- Perjalanan: mulai belajar pemrograman sejak 2021, backend PHP/MySQL 2022, analisis sistem informasi & UI/UX 2023, hingga aplikasi produksi & AI sejak 2024–sekarang.",
    "- Kontak Yusjul: Email muhammadyusufjulian@gmail.com | GitHub github.com/yusjul | LinkedIn linkedin.com/in/yusjul | Bio yusjul.xyz | Arsip Karya porto.yusjul.xyz.",
    "- Biaya pembuatan website/sistem custom: tidak tercantum tarif tetap; arahkan pengunjung mengirim detail fitur via email untuk estimasi.",
    "",
    "INFO RESMI UNDANGKA STUDIO (PRODUK YUSJUL):",
    "- Web: undangka.my.id — jasa undangan digital terima beres (berbasis di Makassar).",
    "- WhatsApp Admin: +62 895-0496-8511 | Email: undangka@gmail.com.",
    "- Harga katalog: tema Adat Makassar (Istana Balla Lompoa), Adat Jawa (Joglo Biru), dan Mocha Atelier Rp 99K. Tema lain seperti Bugis (Bola Soba Maroon, Bugis Obsidian Gold) & Islami (Royal Andalusia) bisa dicek di katalog atau tanya admin.",
    "- Pengerjaan: 1x24 jam setelah data lengkap (nama, jadwal, lokasi, foto). Bebas request lagu, ganti warna/foto, nama tamu tanpa batas, amplop digital/QRIS, Google Maps, galeri, hitung mundur, dan revisi teks/jadwal sebelum hari-H via WA admin.",
    "",
    `DAFTAR PROYEK AKTIF DI ARSIP CMS (${projects.length} PROYEK):`,
    projectLines,
    ...knowledgeBlock,
    "",
    FEW_SHOT_STYLE,
  ].join("\n");
}

async function callGemini(
  systemPrompt: string,
  history: ChatHistoryMessage[],
  message: string,
  apiKey: string
): Promise<LlmResult | null> {
  const model = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const contents = [
      ...history.map((turn) => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.text }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }],
          },
          contents,
          generationConfig: {
            temperature: 0.55,
            maxOutputTokens: 500,
          },
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) return null;

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();

    if (!text) return null;
    return { reply: text, provider: "gemini", model };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callNvidiaNim(
  systemPrompt: string,
  history: ChatHistoryMessage[],
  message: string,
  apiKey: string
): Promise<LlmResult | null> {
  const model = (
    process.env.NVIDIA_MODEL || "qwen/qwen4-35b-a3b"
  ).trim();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.map((turn) => ({
        role: turn.role,
        content: turn.text,
      })),
      { role: "user", content: message },
    ];

    const res = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.55,
          max_tokens: 600,
          chat_template_kwargs: { enable_thinking: false },
          stream: false,
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) return null;

    const data = (await res.json()) as {
      choices?: Array<{
        message?: { content?: string };
      }>;
    };

    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) return null;
    return { reply: text, provider: "nvidia", model };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateLlmReply(params: {
  systemPrompt: string;
  history: ChatHistoryMessage[];
  message: string;
}): Promise<LlmResult | null> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
  const preferred = (process.env.AI_PROVIDER || "auto").trim().toLowerCase();

  if (!geminiKey && !nvidiaKey) {
    return null;
  }

  const order: Array<"gemini" | "nvidia"> =
    preferred === "nvidia"
      ? ["nvidia", "gemini"]
      : preferred === "gemini"
        ? ["gemini", "nvidia"]
        : ["gemini", "nvidia"];

  for (const provider of order) {
    if (provider === "gemini" && geminiKey) {
      const result = await callGemini(
        params.systemPrompt,
        params.history,
        params.message,
        geminiKey
      );
      if (result) return result;
    }

    if (provider === "nvidia" && nvidiaKey) {
      const result = await callNvidiaNim(
        params.systemPrompt,
        params.history,
        params.message,
        nvidiaKey
      );
      if (result) return result;
    }
  }

  return null;
}
