"use client";

import React, { useState } from 'react';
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
      // Ignore clipboard failure
    }
  };

  return (
    <footer id="kontak" className="border-t border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2">
            <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
              Kontak
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Terbuka untuk kolaborasi proyek, diskusi teknis, atau kesempatan kerja.
            </p>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-sm text-ink underline underline-offset-4 decoration-hairline-strong hover:opacity-75 transition-opacity"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md border border-hairline px-2 py-1 font-mono text-[11px] text-ink-muted hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" />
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

            <div className="flex items-center gap-5 text-sm text-ink-muted">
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

        <div className="border-t border-hairline pt-6 flex items-center justify-between gap-4 text-xs text-ink-muted">
          <span>© 2026 {PROFILE.fullName}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
          >
            <span>Ke atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default ContactSection;
