"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const CONTACT_LINKS = [
  {
    id: "link-bio",
    title: "Link Bio",
    subtitle: "Kartu profil & tautan cepat",
    displayUrl: "yusjul.xyz",
    href: "https://yusjul.xyz",
  },
  {
    id: "undangka",
    title: "Undangka Studio",
    subtitle: "Platform undangan digital & CMS",
    displayUrl: "undangka.my.id",
    href: "https://undangka.my.id",
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "Open-source & eksperimen kode",
    displayUrl: "@yusjul",
    href: PROFILE.githubUrl,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Profil profesional & kolaborasi",
    displayUrl: "in/yusjul",
    href: PROFILE.linkedinUrl,
  },
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section
        id="kontak"
        className="mx-auto w-full max-w-[1040px] scroll-mt-24 px-4 sm:px-6 pt-10 sm:pt-14 pb-24 space-y-6"
      >
        <div className="space-y-2">
          <div className="glass-blue-bar h-[3px] w-9 rounded-full" />
          <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-ink">
            Links &amp; <span className="glass-blue-text">Contact</span>
          </h2>
          <p className="text-sm text-muted">
            Terbuka untuk kolaborasi proyek, sistem operasional, atau kesempatan kerja
          </p>
        </div>

        {/* 2x2 Frosted Glass Links Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
          {CONTACT_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={
                {
                  "--shimmer-duration": "14s",
                  "--shimmer-delay": `${(idx * 2.5 + 1.4).toFixed(1)}s`,
                } as React.CSSProperties
              }
              className="glass-surface glass-shimmer glass-interactive group flex items-center justify-between gap-2.5 sm:gap-4 rounded-2xl px-3.5 py-3.5 sm:px-4.5 sm:py-4"
            >
              <div className="relative z-10 min-w-0 space-y-0.5">
                <div className="text-[13px] sm:text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-200">
                  {item.title}
                </div>
                <div className="truncate text-[11px] sm:text-xs text-muted">
                  {item.subtitle}
                </div>
              </div>

              <div className="relative z-10 flex shrink-0 items-center gap-2.5">
                <span className="hidden sm:inline font-mono text-xs text-muted">
                  {item.displayUrl}
                </span>
                <span className="glass-blue-arrow inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-blue-700 transition-all duration-300 group-hover:border-blue-500/45 group-hover:bg-blue-500/15 dark:text-blue-200 dark:group-hover:border-blue-300/45 dark:group-hover:bg-blue-500/25 dark:group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Direct Email Glass Bar */}
        <div className="glass-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl px-5 py-4">
          <div className="relative z-10 flex items-center gap-3 min-w-0">
            <span className="glass-blue-well inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-blue-600 dark:text-blue-300">
              <Mail className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-muted">Direct Email</div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block truncate font-mono text-xs sm:text-sm text-ink transition-colors hover:text-blue-600 dark:hover:text-blue-300"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-muted" />
                  <span>Salin Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-btn-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white"
            >
              <span>Kirim Pesan</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-blue-500/12 bg-white/55 backdrop-blur-md dark:border-blue-200/[0.08] dark:bg-[#050913]/60">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-6 text-xs text-muted">
          <div>
            <span className="font-medium text-ink">Yusjul</span>
            <span className="mx-2 text-slate-400 dark:text-slate-600">·</span>
            <span>Makassar, Indonesia</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a
              href="https://yusjul.xyz"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-300"
            >
              yusjul.xyz
            </a>
            <Link
              href="/admin"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-300"
            >
              CMS Admin
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-blue-300 cursor-pointer"
            >
              <span>Ke atas</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

export default ContactSection;
