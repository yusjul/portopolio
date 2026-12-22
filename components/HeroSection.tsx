"use client";

import React from "react";
import {
  ArrowRight,
  Cpu,
  Globe,
  Layers,
  Monitor,
  Sparkles,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  projectsCount: number;
  onOpenAi: () => void;
}

const CAPABILITIES = [
  {
    id: "web-dev",
    label: "Web Development",
    shortDesc: "Modern Next.js & fullstack web apps",
    icon: "code" as const,
  },
  {
    id: "ops-systems",
    label: "Operational Systems",
    shortDesc: "POS FEFO/EOQ, WMS & custom CMS",
    icon: "layers" as const,
  },
  {
    id: "ai-integration",
    label: "AI Integration",
    shortDesc: "Practical AI assistants & automation",
    icon: "cpu" as const,
  },
  {
    id: "hospitality",
    label: "Hospitality & Web",
    shortDesc: "Hotel signage, captive portal & RSVP",
    icon: "globe" as const,
  },
];

function CapabilityIcon({
  icon,
}: {
  icon: (typeof CAPABILITIES)[number]["icon"];
}) {
  const cls = "h-5 w-5 text-blue-600 dark:text-blue-300";
  switch (icon) {
    case "code":
      return <Monitor className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

export function HeroSection({ projectsCount, onOpenAi }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 pt-24 sm:pt-28 pb-10 sm:pb-14 space-y-12 sm:space-y-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-10 pt-2 sm:pt-4">
        {/* Left Editorial Column */}
        <div className="space-y-5">
          <div className="space-y-3">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.14]">
              <span className="glass-blue-text inline-block pb-1">Yusjul</span>
            </h1>

            <p className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-ink leading-snug max-w-[34ch]">
              {PROFILE.headlinePre}
              <span className="text-blue-600 dark:text-blue-300">
                {PROFILE.headlineItalic}
              </span>
              {PROFILE.headlinePost}
            </p>

            <p className="max-w-[48ch] text-sm sm:text-[15px] leading-relaxed text-muted">
              {PROFILE.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#karya"
              className="glass-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
            >
              <span>Lihat Karya ({projectsCount})</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#tentang"
              className="glass-chip inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink"
            >
              <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Tentang</span>
            </a>
          </div>
        </div>

        {/* Right Editorial Frosted Glass Code Surface */}
        <div
          style={
            {
              "--shimmer-duration": "14s",
              "--shimmer-delay": "1.2s",
            } as React.CSSProperties
          }
          className="glass-surface glass-shimmer rounded-2xl p-4 sm:p-5"
        >
          <div className="relative z-10 flex items-center justify-between border-b border-blue-500/12 pb-3 dark:border-blue-200/[0.09]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-slate-400/30 bg-slate-300/80 dark:border-white/10 dark:bg-slate-500/45" />
              <span className="h-2.5 w-2.5 rounded-full border border-slate-400/30 bg-slate-300/80 dark:border-white/10 dark:bg-slate-500/45" />
              <span className="glass-blue-dot h-2.5 w-2.5 rounded-full" />
            </div>
            <span className="font-mono text-[11px] text-muted">
              archive.ts · porto.yusjul.xyz
            </span>
          </div>

          <pre className="relative z-10 mt-4 overflow-x-auto font-mono text-[12px] sm:text-[12.5px] leading-6 text-slate-600 dark:text-slate-300 no-scrollbar">
            <code>
              <span className="font-medium text-blue-600 dark:text-blue-400">
                const
              </span>{" "}
              <span className="text-ink">portfolio</span> = {"{\n"}
              {"  "}owner:{" "}
              <span className="text-blue-700 dark:text-blue-200">
                &quot;Yusjul&quot;
              </span>
              ,{"\n"}
              {"  "}base:{" "}
              <span className="text-blue-700 dark:text-blue-200">
                &quot;Makassar, ID&quot;
              </span>
              ,{"\n"}
              {"  "}focus: [{"\n"}
              {"    "}
              <span className="text-blue-700 dark:text-blue-200">
                &quot;Web &amp; CMS&quot;
              </span>
              ,{"\n"}
              {"    "}
              <span className="text-blue-700 dark:text-blue-200">
                &quot;POS, WMS &amp; Signage&quot;
              </span>
              ,{"\n"}
              {"    "}
              <span className="text-blue-700 dark:text-blue-200">
                &quot;AI Automation&quot;
              </span>
              {"\n"}
              {"  "}],{"\n"}
              {"  "}published:{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-300">
                {projectsCount}
              </span>
              {"\n"}
              {"};"}
            </code>
          </pre>

          <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-blue-500/12 pt-3 dark:border-blue-200/[0.09]">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300/85">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>Open for collaboration</span>
            </span>

            <button
              type="button"
              onClick={onOpenAi}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tanya Yusjul AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Capabilities Frosted Glass Bar */}
      <div
        style={
          {
            "--shimmer-duration": "15s",
            "--shimmer-delay": "3.8s",
          } as React.CSSProperties
        }
        className="glass-surface glass-shimmer rounded-2xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-blue-500/12 dark:divide-blue-200/[0.08]"
      >
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.id}
            className="relative z-10 flex flex-col items-center justify-center gap-2 px-3 py-5 text-center transition-colors hover:bg-blue-500/[0.04] dark:hover:bg-blue-200/[0.03]"
          >
            <span className="glass-blue-well inline-flex h-9 w-9 items-center justify-center rounded-xl">
              <CapabilityIcon icon={cap.icon} />
            </span>
            <span className="text-[13px] font-medium text-ink leading-snug">
              {cap.label}
            </span>
            <span className="hidden sm:block max-w-[19ch] text-[11.5px] leading-snug text-muted">
              {cap.shortDesc}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroSection;
