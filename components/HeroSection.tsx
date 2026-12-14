"use client";

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function HeroSection() {
  return (
    <section id="beranda" className="pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-5">
          <p className="text-sm text-ink-muted">
            {PROFILE.fullName} — {PROFILE.role}
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.12]">
            {PROFILE.headline}
          </h1>

          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink hover:opacity-70 transition-opacity underline underline-offset-4 decoration-hairline-strong"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink hover:opacity-70 transition-opacity underline underline-offset-4 decoration-hairline-strong"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-ink hover:opacity-70 transition-opacity underline underline-offset-4 decoration-hairline-strong"
            >
              Email
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
