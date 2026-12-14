"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  Share2,
} from 'lucide-react';
import { PROFILE, type ProjectItem } from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';

interface BioProfileClientProps {
  projects: ProjectItem[];
}

function GithubGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function BioProfileClient({ projects }: BioProfileClientProps) {
  const [timeText, setTimeText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Makassar',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeText(`${formatted.replace('.', ':')} WITA`);
      } catch {
        setTimeText('WITA');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://yusjul.xyz/bio';
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Yusuf Julian — Portofolio & Tautan',
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // ignore user cancel
    }
  };

  const previewProjects = projects.slice(0, 6);
  const fanThumbs = projects.slice(0, 3);

  return (
    <div className="grain min-h-screen bg-paper text-ink relative">
      <div className="relative z-10 mx-auto max-w-[460px] px-4 sm:px-5 pt-5 pb-14 space-y-6">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-lime ring-2 ring-lime/25" />
            <span>MAKASSAR{timeText ? ` · ${timeText}` : ''}</span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleShare}
              aria-label="Bagikan tautan profil"
              className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-sheet px-3 py-1.5 font-mono text-[11px] text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
            >
              {shared ? (
                <>
                  <Check className="h-3 w-3 text-signal" />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3 w-3" />
                  <span>Bagikan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expressive Profile Card */}
        <section className="rounded-[26px] border border-rule bg-sheet p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-4">
            {/* Playful tilted monogram stamp */}
            <div className="group relative shrink-0">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-lime text-black font-serif text-2xl font-extrabold tracking-tight -rotate-3 transition-transform duration-300 group-hover:rotate-0 shadow-[0_6px_0_rgba(0,0,0,0.22)]">
                YJ
              </div>
            </div>

            <div className="min-w-0 space-y-0.5">
              <h1 className="font-serif text-2xl text-ink leading-tight truncate">
                {PROFILE.shortName}
              </h1>
              <p className="font-mono text-xs text-ink-muted">
                @yusjul · Sistem Informasi
              </p>
            </div>
          </div>

          <p className="text-sm text-ink-secondary leading-relaxed">
            Bikin aplikasi web, sistem kasir & inventaris, digital signage hotel, dan tools lokal yang benar-benar dipakai.
          </p>

          {/* Compact Topic Tags — organic rhythm */}
          <div className="flex flex-wrap gap-1.5">
            {['Web App', 'POS & Sistem', 'CMS', 'Otomasi'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-rule bg-mat px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* PRIMARY CTA CARD — Direct to Full Portfolio */}
        <Link
          href="/"
          className="group block rounded-[26px] bg-lime p-5 sm:p-6 text-black transition-transform duration-200 active:scale-[0.985] hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-black/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
                {projects.length} Karya Nyata
              </span>
              <h2 className="font-serif text-[1.65rem] leading-[1.08] text-black pt-1">
                Buka Portofolio Lengkap
              </h2>
              <p className="text-xs text-black/75 leading-relaxed max-w-[260px]">
                Lihat seluruh tangkapan layar proyek, detail teknologi, dan fitur yang dibangun.
              </p>
            </div>

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-lime transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>

          {/* Fanned Screenshot Preview Strip inside primary button */}
          {fanThumbs.length > 0 && (
            <div className="mt-5 grid grid-cols-3 gap-2">
              {fanThumbs.map((proj, idx) => (
                <div
                  key={proj.id}
                  className={`aspect-[16/10] overflow-hidden rounded-xl border border-black/15 bg-black/10 transition-transform duration-300 ${
                    idx === 0
                      ? '-rotate-1 group-hover:rotate-0'
                      : idx === 2
                      ? 'rotate-1 group-hover:rotate-0'
                      : ''
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-black/12 pt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-black">
            <span>yusjul.xyz</span>
            <span className="inline-flex items-center gap-1">
              Jelajahi
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        {/* Horizontal Swipeable Work Peek */}
        {previewProjects.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Cuplikan Proyek
              </span>
              <Link
                href="/#karya"
                className="font-mono text-[11px] text-signal hover:underline underline-offset-4"
              >
                Semua ({projects.length}) →
              </Link>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-5 sm:px-5">
              {previewProjects.map((project) => (
                <Link
                  key={project.id}
                  href="/#karya"
                  className="group snap-start shrink-0 w-[210px] rounded-2xl border border-rule bg-sheet overflow-hidden hover:border-rule-strong transition-colors"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-mat border-b border-rule">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 space-y-0.5">
                    <div className="font-serif text-sm text-ink truncate">
                      {project.title}
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted truncate">
                      {project.subtitle || project.category}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Organic Asymmetric Link Tiles */}
        <section className="space-y-3">
          <span className="block px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Tautan & Layanan
          </span>

          {/* Featured Live Service — Undangka Studio */}
          <a
            href="https://undangka.my.id"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-[22px] border border-rule bg-sheet p-4 hover:border-rule-strong transition-all active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mat border border-rule text-ink">
                <Globe className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-serif text-base text-ink leading-tight">
                  Undangka Studio
                </div>
                <div className="font-mono text-[11px] text-ink-muted truncate mt-0.5">
                  Undangan digital terima beres · undangka.my.id
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* 2-Column Compact Social Bento */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[22px] border border-rule bg-sheet p-4 min-h-[116px] hover:border-rule-strong transition-all active:scale-[0.98]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mat border border-rule text-ink">
                  <GithubGlyph />
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink transition-colors" />
              </div>
              <div>
                <div className="font-serif text-base text-ink leading-tight">
                  GitHub
                </div>
                <div className="font-mono text-[11px] text-ink-muted mt-0.5">
                  @yusjul
                </div>
              </div>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[22px] border border-rule bg-sheet p-4 min-h-[116px] hover:border-rule-strong transition-all active:scale-[0.98]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mat border border-rule text-ink">
                  <LinkedinGlyph />
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-ink transition-colors" />
              </div>
              <div>
                <div className="font-serif text-base text-ink leading-tight">
                  LinkedIn
                </div>
                <div className="font-mono text-[11px] text-ink-muted mt-0.5">
                  in/yusjul
                </div>
              </div>
            </a>
          </div>

          {/* Direct Email Card with 1-Tap Copy */}
          <div className="flex items-center justify-between gap-3 rounded-[22px] border border-rule bg-sheet p-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3.5 min-w-0 group"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mat border border-rule text-ink">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-serif text-base text-ink leading-tight group-hover:text-signal transition-colors">
                  Email / Kerja Sama
                </div>
                <div className="font-mono text-[11px] text-ink-muted truncate mt-0.5">
                  {PROFILE.email}
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rule bg-mat px-3 py-1.5 font-mono text-[11px] text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-signal" />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Quiet Footer */}
        <footer className="pt-4 text-center font-mono text-[11px] text-ink-muted">
          © 2026 {PROFILE.fullName}
        </footer>
      </div>
    </div>
  );
}

export default BioProfileClient;
