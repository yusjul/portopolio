import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function HeroSection() {
  return (
    <section id="beranda" className="pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {PROFILE.fullName} — {PROFILE.role}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-normal tracking-[-0.02em] text-ink leading-[1.06]">
              {PROFILE.headlinePre}
              <em className="italic text-terracotta">{PROFILE.headlineItalic}</em>
              {PROFILE.headlinePost}
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-5 lg:pb-1">
            <p className="text-sm text-ink-secondary leading-relaxed">
              {PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                Email
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
