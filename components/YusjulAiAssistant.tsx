"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Folder,
  HelpCircle,
  Mail,
  Minus,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import templatesData from "@/data/yusjul-ai-templates.json";
import { YusjulAiOrb } from "@/components/YusjulAiOrb";
import type { ChatAction } from "@/app/api/chat/route";

interface QuickActionItem {
  id: string;
  label: string;
  icon: "folder" | "user" | "mail" | "help";
  intentId: string;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  actions?: ChatAction[];
  suggestions?: string[];
}

interface YusjulAiAssistantProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const quickActions = templatesData.quickActions as QuickActionItem[];
const TYPING_CHARS = Array.from("Mengetik...");

function QuickActionIcon({ icon }: { icon: QuickActionItem["icon"] }) {
  const cls = "h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0";
  switch (icon) {
    case "folder":
      return <Folder className={cls} />;
    case "user":
      return <User className={cls} />;
    case "mail":
      return <Mail className={cls} />;
    case "help":
      return <HelpCircle className={cls} />;
  }
}

function WavyTypingText({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      {TYPING_CHARS.map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="typing-wave-char"
          style={{ animationDelay: `${idx * 65}ms` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export function YusjulAiAssistant({
  isOpen,
  onOpenChange,
}: YusjulAiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: templatesData.greeting,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handleKey);

    const isMobile = window.innerWidth < 768;
    let savedScrollY = 0;
    const prevBodyStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      overflow: document.body.style.overflow,
      width: document.body.style.width,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    if (isMobile) {
      savedScrollY = window.scrollY;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      if (isMobile) {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.position = prevBodyStyle.position;
        document.body.style.top = prevBodyStyle.top;
        document.body.style.left = prevBodyStyle.left;
        document.body.style.right = prevBodyStyle.right;
        document.body.style.overflow = prevBodyStyle.overflow;
        document.body.style.width = prevBodyStyle.width;
        const prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, savedScrollY);
        document.documentElement.style.scrollBehavior = prevScrollBehavior;
      }
    };
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (isOpen && messagesRef.current) {
      messagesRef.current.scrollTo({
        top: messagesRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (text: string, intentId?: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: nextId("user"),
      role: "user",
      text: trimmed,
    };

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const [response] = await Promise.all([
        fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, intentId, history }),
        }),
        new Promise((resolve) => setTimeout(resolve, 1300)),
      ]);

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data = (await response.json()) as {
        reply: string;
        actions?: ChatAction[];
        suggestions?: string[];
      };

      setMessages((prev) => [
        ...prev,
        {
          id: nextId("assistant"),
          role: "assistant",
          text: data.reply,
          actions: data.actions,
          suggestions: data.suggestions,
        },
      ]);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("assistant-err"),
          role: "assistant",
          text: "Maaf, terjadi gangguan sementara saat memuat jawaban. Silakan coba lagi atau hubungi langsung melalui email.",
          actions: [
            {
              label: "Kirim Email",
              href: "mailto:muhammadyusufjulian@gmail.com",
              type: "external",
            },
          ],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleScrollAction = (href: string) => {
    if (href.startsWith("#")) {
      if (window.innerWidth < 768) {
        onOpenChange(false);
        requestAnimationFrame(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const showInitialQuickActions = messages.length <= 1;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[120] flex flex-col items-end">
      {/* Expanded Frosted Glass Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Yusjul AI Assistant"
          style={
            {
              "--shimmer-duration": "16s",
              "--shimmer-delay": "3s",
            } as React.CSSProperties
          }
          className="glass-modal glass-shimmer overscroll-contain mb-3 flex w-[calc(100vw-2rem)] max-w-[388px] flex-col rounded-[26px] text-ink"
        >
          {/* Header */}
          <div className="relative z-10 flex touch-none items-center justify-between border-b border-blue-500/12 px-4 py-3.5 dark:border-blue-200/[0.1]">
            <div className="flex items-center gap-3">
              <YusjulAiOrb size="sm" animate={false} blink showOrbit={false} />
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-ink leading-tight">
                  {templatesData.assistantName}
                </h2>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isTyping
                        ? "bg-blue-500 dark:bg-blue-400 animate-pulse"
                        : "bg-emerald-500 dark:bg-emerald-400"
                    }`}
                  />
                  {isTyping ? (
                    <WavyTypingText className="font-medium text-blue-600 dark:text-blue-300" />
                  ) : (
                    <span>{templatesData.statusText}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Perkecil Yusjul AI"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-500/15 bg-white/70 text-slate-600 transition-colors hover:border-blue-500/30 hover:bg-white hover:text-slate-900 dark:border-blue-200/15 dark:bg-blue-200/[0.05] dark:text-slate-300 dark:hover:border-blue-200/25 dark:hover:bg-blue-200/10 dark:hover:text-white cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Tutup Yusjul AI"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-500/15 bg-white/70 text-slate-600 transition-colors hover:border-blue-500/30 hover:bg-white hover:text-slate-900 dark:border-blue-200/15 dark:bg-blue-200/[0.05] dark:text-slate-300 dark:hover:border-blue-200/25 dark:hover:bg-blue-200/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesRef}
            className="relative z-10 max-h-[340px] sm:max-h-[370px] space-y-3 overflow-y-auto overscroll-contain touch-pan-y px-4 py-4 no-scrollbar"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.role === "user"
                      ? "glass-btn-primary rounded-br-md text-white"
                      : "rounded-bl-md border border-blue-500/14 bg-white/80 text-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-blue-200/[0.11] dark:bg-[#101c34]/78 dark:text-slate-100 dark:shadow-[inset_0_1px_0_rgba(226,238,255,0.12)]"
                  }`}
                >
                  <span>{msg.text}</span>
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.actions.map((action) =>
                      action.type === "scroll" ? (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleScrollAction(action.href)}
                          className="glass-chip inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-medium text-blue-700 dark:text-blue-200 cursor-pointer"
                        >
                          <span>{action.label}</span>
                        </button>
                      ) : (
                        <a
                          key={action.label}
                          href={action.href}
                          target={
                            action.href.startsWith("mailto:") ? undefined : "_blank"
                          }
                          rel={
                            action.href.startsWith("mailto:")
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="glass-chip inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-medium text-ink"
                        >
                          <span>{action.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                        </a>
                      )
                    )}
                  </div>
                )}

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => void sendMessage(suggestion)}
                        className="rounded-full border border-blue-500/15 bg-blue-500/[0.06] px-2.5 py-1 text-[11px] text-slate-700 transition-colors hover:border-blue-500/30 hover:bg-blue-500/12 hover:text-blue-800 dark:border-blue-200/12 dark:bg-blue-200/[0.04] dark:text-slate-300 dark:hover:border-blue-300/25 dark:hover:bg-blue-400/12 dark:hover:text-white cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {showInitialQuickActions && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {quickActions.map((qa) => (
                  <button
                    key={qa.id}
                    type="button"
                    onClick={() => void sendMessage(qa.label, qa.intentId)}
                    className="glass-chip flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-medium text-ink cursor-pointer"
                  >
                    <QuickActionIcon icon={qa.icon} />
                    <span className="truncate">{qa.label}</span>
                  </button>
                ))}
              </div>
            )}

            {isTyping && (
              <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-blue-500/14 bg-white/80 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-blue-200/12 dark:bg-[#101c34]/78 dark:shadow-[inset_0_1px_0_rgba(226,238,255,0.1)]">
                <div className="flex items-center gap-1">
                  <span
                    className="typing-wave-dot h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-300"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="typing-wave-dot h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-blue-400"
                    style={{ animationDelay: "140ms" }}
                  />
                  <span
                    className="typing-wave-dot h-1.5 w-1.5 rounded-full bg-blue-400 dark:bg-blue-300"
                    style={{ animationDelay: "280ms" }}
                  />
                </div>
                <WavyTypingText className="text-[12px] font-medium text-blue-700/90 dark:text-blue-200/90" />
              </div>
            )}
          </div>

          {/* Input Bar & Footer */}
          <div className="relative z-10 touch-none border-t border-blue-500/12 px-3.5 pb-3 pt-3 dark:border-blue-200/[0.08]">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-blue-500/20 bg-white/85 px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] focus-within:border-blue-500/50 dark:border-blue-200/15 dark:bg-[#070d1b]/80 dark:shadow-[inset_0_1px_0_rgba(226,238,255,0.08)] dark:focus-within:border-blue-400/45">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400/90" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={templatesData.placeholder}
                  aria-label="Tulis pesan untuk Yusjul AI"
                  maxLength={400}
                  className="w-full bg-transparent text-[13px] text-ink placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Kirim pesan"
                className="glass-btn-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            <p className="mt-2.5 text-center text-[11px] text-muted">
              {templatesData.footerNote}
            </p>
          </div>
        </section>
      )}

      {/* Floating Minimal Animated Glass Orb Chat Bubble */}
      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Tutup Yusjul AI" : "Buka Yusjul AI"}
        className={`glass-nav glass-shimmer group relative inline-flex h-15 w-15 items-center justify-center rounded-full rounded-br-[12px] p-1 transition-all duration-300 hover:border-blue-500/45 dark:hover:border-blue-300/45 active:scale-[0.95] cursor-pointer ${
          isOpen ? "" : "yusjul-bubble-float"
        }`}
      >
        <YusjulAiOrb size="md" animate={false} blink showOrbit />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-1.5 z-10 flex h-2.5 w-2.5"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white/80 bg-emerald-500 dark:border-[#0a1326] dark:bg-emerald-400" />
        </span>
      </button>
    </div>
  );
}
