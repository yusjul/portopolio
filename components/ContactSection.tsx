"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const buildDraftText = () =>
    `Halo ${PROFILE.shortName},\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
    const body = encodeURIComponent(buildDraftText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildDraftText());
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setIsSubmitted(false);
    setCopiedDraft(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="kontak" className="pt-20 pb-10 sm:pt-28 sm:pb-12 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left direct contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                04 — Kontak
              </div>
              <h2 className="text-section-title text-ink">
                Mari berdiskusi atau berkolaborasi
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Terbuka untuk kolaborasi proyek web, diskusi teknis, serta kesempatan magang atau pekerjaan.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              {/* Email row with direct Copy button */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 hover:border-hairline-strong transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface-elevated text-ink-secondary group-hover:text-accent transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Email
                    </div>
                    <div className="truncate font-mono text-xs font-medium text-ink group-hover:text-accent transition-colors">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-hairline bg-surface-elevated px-2.5 font-mono text-[11px] text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-status" />
                      <span className="text-status">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 hover:border-hairline-strong transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface-elevated text-ink-secondary group-hover:text-accent transition-colors">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      GitHub
                    </div>
                    <div className="truncate font-mono text-xs font-medium text-ink group-hover:text-accent transition-colors">
                      {PROFILE.githubLabel}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface p-3.5 hover:border-hairline-strong transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface-elevated text-ink-secondary group-hover:text-accent transition-colors">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      LinkedIn
                    </div>
                    <div className="truncate font-mono text-xs font-medium text-ink group-hover:text-accent transition-colors">
                      {PROFILE.linkedinLabel}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Right message composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-surface p-6 sm:p-8 shadow-2xs"
          >
            {isSubmitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-status/15 text-status">
                  <Check className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="font-display text-lg font-bold text-ink">
                    Draf Email Siap Dikirim
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Aplikasi email Anda seharusnya terbuka otomatis. Jika belum terbuka, salin draf pesan di bawah dan kirim ke{' '}
                    <span className="font-mono text-ink">{PROFILE.email}</span>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-status" />
                        <span>Draf Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Draf Pesan</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-canvas hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Tulis Pesan Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                    >
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama lengkap Anda"
                      className="w-full rounded-xl border border-hairline bg-surface-elevated/60 px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full rounded-xl border border-hairline bg-surface-elevated/60 px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan singkat proyek, diskusi, atau kesempatan yang ingin dibahas..."
                    className="w-full rounded-xl border border-hairline bg-surface-elevated/60 px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 resize-none transition-all"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[11px] text-ink-muted">
                    Membuka draf langsung ke {PROFILE.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>Kirim Pesan</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="border-t border-hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-muted text-center sm:text-left">
            © 2026 {PROFILE.fullName}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}

export default ContactSection;
