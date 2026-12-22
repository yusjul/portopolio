"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PROFILE, TIMELINE } from "@/data/portfolio";
import { YusjulAiOrb } from "@/components/YusjulAiOrb";

interface AboutSectionProps {
  projectsCount: number;
  onOpenAi: () => void;
}

export function AboutSection({ projectsCount, onOpenAi }: AboutSectionProps) {
  const stats = [
    { value: `${Math.max(15, projectsCount)}+`, label: "Projects" },
    { value: "10+", label: "Digital Systems" },
    { value: "100%", label: "Commitment" },
    { value: "24/7", label: "Always Learning" },
  ];

  return (
    <section
      id="tentang"
      className="mx-auto w-full max-w-[1040px] scroll-mt-24 px-4 sm:px-6 py-10 sm:py-14 space-y-6"
    >
      {/* Top Row: Editorial About Card + Yusjul AI Interactive Orb */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_256px] items-stretch gap-5">
        <div
          style={
            {
              "--shimmer-duration": "14.5s",
              "--shimmer-delay": "5.2s",
            } as React.CSSProperties
          }
          className="glass-surface glass-shimmer flex flex-col justify-between rounded-2xl p-6 sm:p-7"
        >
          <div className="relative z-10 space-y-3.5">
            <div className="glass-blue-bar h-[3px] w-9 rounded-full" />
            <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-ink">
              Tentang <span className="glass-blue-text">Yusjul</span>
            </h2>
            <p className="max-w-[58ch] text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
              {PROFILE.about}
            </p>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#kontak"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200"
            >
              <span>Diskusi Proyek</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <span className="text-xs text-slate-400 dark:text-slate-500">·</span>
            <span className="font-mono text-xs text-muted">
              Makassar, Indonesia
            </span>
          </div>
        </div>

        {/* Interactive Yusjul AI Orb Card */}
        <button
          type="button"
          onClick={onOpenAi}
          style={
            {
              "--shimmer-duration": "13.5s",
              "--shimmer-delay": "2.6s",
            } as React.CSSProperties
          }
          className="glass-surface glass-shimmer glass-interactive group flex flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center cursor-pointer"
        >
          <div className="relative z-10">
            <YusjulAiOrb size="lg" animate blink showOrbit />
          </div>
          <div className="relative z-10 space-y-1">
            <div className="text-sm font-semibold text-ink">Tanya Yusjul AI</div>
            <p className="text-xs text-muted">Asisten interaktif portofolio</p>
          </div>
        </button>
      </div>

      {/* Perjalanan (Timeline) Frosted Glass Card */}
      <div className="glass-surface rounded-2xl p-5 sm:p-6">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Perjalanan
            </h3>
            <span className="font-mono text-[11px] text-blue-600 dark:text-blue-300">
              2021 — Sekarang
            </span>
          </div>

          <ol className="divide-y divide-blue-500/12 dark:divide-blue-200/[0.08]">
            {TIMELINE.map((item) => (
              <li
                key={item.year}
                className="py-3.5 first:pt-1 last:pb-0 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1.5 sm:gap-4 items-baseline text-sm"
              >
                <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-300">
                  {item.year}
                </span>
                <span className="text-slate-600 dark:text-slate-300/90 leading-relaxed">
                  {item.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Stats Glass Dock */}
      <div className="glass-surface rounded-2xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-blue-500/12 dark:divide-blue-200/[0.08]">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative z-10 flex flex-col items-center justify-center px-4 py-4.5 text-center"
          >
            <span className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-ink">
              {stat.value}
            </span>
            <span className="mt-1 text-xs text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutSection;
