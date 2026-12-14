"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <footer id="kontak" className="border-t border-rule py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Kontak
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
              Terbuka untuk kolaborasi proyek atau kesempatan kerja.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 lg:pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-sm sm:text-base text-ink border-b border-rule-strong pb-0.5 hover:border-signal hover:text-signal transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 border border-rule bg-mat px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-signal" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-6 font-mono text-xs text-ink-muted">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-rule pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-ink-muted">
          <span>© 2026 {PROFILE.fullName}</span>
          <div className="flex items-center gap-5">
            <a
              href="https://yusjul.xyz"
              className="hover:text-ink transition-colors"
            >
              Link Bio
            </a>
            <Link
              href="/admin"
              className="hover:text-ink transition-colors"
            >
              CMS Admin
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
            >
              <span>Ke atas</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default ContactSection;
