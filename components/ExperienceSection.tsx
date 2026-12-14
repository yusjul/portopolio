"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Binary,
  Code,
  Database,
  FileCode,
  Globe,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';
import { MILESTONES, SKILLS, type SkillItem } from '@/data/portfolio';

const SKILL_ICONS: Record<SkillItem['icon'], React.ComponentType<{ className?: string }>> = {
  code: Code,
  'file-code': FileCode,
  layers: Layers,
  database: Database,
  binary: Binary,
  terminal: Terminal,
  palette: Palette,
  globe: Globe,
};

export function ExperienceSection() {
  return (
    <section id="keahlian" className="py-20 sm:py-28 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-20">
        {/* Technical Skills Grid */}
        <div className="space-y-10">
          <div className="space-y-3 max-w-xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              03 — Keahlian Teknis
            </div>
            <h2 className="text-section-title text-ink">
              Teknologi yang rutin digunakan
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Perangkat dan bahasa pemrograman utama dalam membangun antarmuka web, alur data, dan skrip otomasi.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SKILLS.map((skill, index) => {
              const IconComponent = SKILL_ICONS[skill.icon];
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group rounded-2xl border border-hairline bg-surface p-5 hover:border-hairline-strong transition-all shadow-2xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface-elevated text-ink-secondary group-hover:text-accent transition-colors">
                    <IconComponent className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  <div className="mt-4 space-y-0.5">
                    <h3 className="font-display text-sm font-bold text-ink">
                      {skill.name}
                    </h3>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {skill.category}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Learning & Development Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Perjalanan
            </div>
            <h3 className="text-section-title text-ink">
              Fase & perkembangan
            </h3>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Proses belajar yang konsisten dari fondasi algoritma hingga pengembangan ekosistem web modern dan pengolahan data.
            </p>
          </div>

          <div className="lg:col-span-8 relative">
            {/* Vertical subtle timeline rail */}
            <div
              className="absolute left-3.5 top-3 bottom-3 w-px bg-hairline-strong"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {MILESTONES.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="relative pl-10"
                >
                  {/* Rail dot */}
                  <span
                    className={`absolute left-[9px] top-6 h-2.5 w-2.5 rounded-full border-2 border-canvas ${
                      index === 0 ? 'bg-accent ring-4 ring-accent-soft' : 'bg-ink-muted'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="rounded-2xl border border-hairline bg-surface p-5 sm:p-6 hover:border-hairline-strong transition-colors shadow-2xs space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {item.year}
                      </span>
                      {index === 0 && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                          Saat Ini
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-display text-base font-bold text-ink">
                        {item.title}
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-hairline">
                      {item.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-surface-elevated border border-hairline px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
