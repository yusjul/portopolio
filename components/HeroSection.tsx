"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Terminal, Code2, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="beranda"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs text-ink-secondary shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
              </span>
              <span className="font-medium">{PROFILE.availability}</span>
            </div>

            {/* Identity kicker + Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                {PROFILE.fullName} · {PROFILE.role}
              </p>
              <h1 className="text-hero text-ink">
                {PROFILE.headlineLead}{' '}
                <span className="text-ink-muted">{PROFILE.headlineAccent}</span>
              </h1>
            </div>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ink-secondary">
              {PROFILE.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('karya')}
                className="group inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:opacity-90 transition-all cursor-pointer"
              >
                <span>Lihat Karya Terpilih</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('kontak')}
                className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface px-5 py-3 text-sm font-semibold text-ink hover:bg-surface-elevated transition-colors cursor-pointer"
              >
                <span>Hubungi Saya</span>
              </button>
            </div>

            {/* Compact direct links */}
            <div className="flex flex-wrap items-center gap-4 pt-3 text-xs text-ink-muted">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span className="font-mono">GitHub</span>
              </a>
              <span className="h-3 w-px bg-hairline-strong" aria-hidden="true" />
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span className="font-mono">LinkedIn</span>
              </a>
              <span className="h-3 w-px bg-hairline-strong" aria-hidden="true" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="font-mono">{PROFILE.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right architectural profile card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-7 shadow-sm">
              {/* Header strip */}
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-elevated border border-hairline text-ink">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-ink">
                      {PROFILE.fullName}
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted">
                      @yusjul
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </span>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-3 gap-3 py-5 border-b border-hairline">
                <div className="rounded-xl bg-surface-elevated/70 border border-hairline p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Mulai
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-ink">
                    {PROFILE.startedYear}
                  </div>
                </div>
                <div className="rounded-xl bg-surface-elevated/70 border border-hairline p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Karya
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-ink">
                    {String(PROJECTS.length).padStart(2, '0')}+
                  </div>
                </div>
                <div className="rounded-xl bg-surface-elevated/70 border border-hairline p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Fokus
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-ink">
                    Web
                  </div>
                </div>
              </div>

              {/* Stack summary */}
              <div className="pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    <Code2 className="h-3.5 w-3.5" />
                    Stack Utama
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-status">
                    <Sparkles className="h-3 w-3" />
                    Aktif
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PHP', 'Python', 'SQL'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-hairline bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
