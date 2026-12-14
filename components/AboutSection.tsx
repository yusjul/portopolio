"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Layout, Server } from 'lucide-react';
import { FOCUS_AREAS, PRINCIPLES, PROFILE, type FocusAreaItem } from '@/data/portfolio';

const FOCUS_ICONS: Record<FocusAreaItem['icon'], React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  server: Server,
  compass: Compass,
  cpu: Cpu,
};

export function AboutSection() {
  return (
    <section id="tentang" className="py-20 sm:py-28 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
        {/* Top editorial row: About + Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              02 — Tentang & Prinsip
            </div>
            <h2 className="text-section-title text-ink">
              Merancang sistem yang jelas dan terstruktur
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {PROFILE.aboutExtended}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {PROFILE.interests.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-hairline bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3 Work Principles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-surface divide-y divide-hairline overflow-hidden shadow-2xs"
          >
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 hover:bg-surface-elevated/45 transition-colors"
              >
                <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">
                  {principle.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-ink">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Focus Areas 2x2 Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
              Bidang minat & pengembangan
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              Area teknis yang aktif dikembangkan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FOCUS_AREAS.map((area, index) => {
              const IconComponent = FOCUS_ICONS[area.icon];
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 space-y-5 hover:border-hairline-strong transition-colors shadow-2xs"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface-elevated text-ink">
                        <IconComponent className="h-5 w-5 stroke-[1.75]" />
                      </div>
                      <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                        {area.status}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-display text-base font-bold text-ink">
                        {area.title}
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-hairline">
                    {area.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-surface-elevated border border-hairline px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
