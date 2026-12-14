"use client";

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Eye, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolio';
import Modal from './ui/Modal';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="karya" className="py-20 sm:py-28 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              01 — Karya & Proyek ({String(PROJECTS.length).padStart(2, '0')})
            </div>
            <h2 className="text-section-title text-ink">
              Tangkapan layar & detail implementasi
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Kumpulan aplikasi web, sistem informasi, perangkat produktivitas, dan otomasi yang pernah dikerjakan beserta teknologi dan penerapan fiturnya.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline bg-surface p-1.5 w-fit"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-surface-elevated border border-hairline shadow-2xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span className="font-mono text-[10px] opacity-65">
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.38, delay: Math.min(index * 0.03, 0.2) }}
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface hover:border-hairline-strong transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shadow-2xs hover:shadow-md"
            >
              {/* Real Screenshot Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`Tangkapan layar ${project.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />

                {/* Top Badge + View Hint */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-black/70 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                    {project.tag}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-white/85 group-hover:text-white transition-colors">
                    <Eye className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Structured Content Body */}
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
                    {project.desc}
                  </p>
                </div>

                {/* Stack & Feature Summary */}
                <div className="space-y-3 pt-3 border-t border-hairline">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface-elevated border border-hairline px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="rounded-md bg-surface-elevated border border-hairline px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                      <Layers className="h-3.5 w-3.5 text-accent" />
                      {project.features.length} Fitur Utama
                    </span>
                    <span className="font-medium group-hover:text-ink transition-colors">
                      Lihat detail →
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Screenshot, Tech & Feature Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={selectedProject ? `${selectedProject.category} · ${selectedProject.tag}` : ''}
        image={selectedProject?.image || ''}
        techStack={selectedProject?.stack || []}
      >
        {selectedProject && (
          <div className="space-y-6">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {selectedProject.desc}
            </p>

            {/* Architecture Highlight */}
            <div className="flex items-start gap-3 rounded-xl border border-hairline bg-surface-elevated/60 px-4 py-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-accent">
                <Cpu className="h-4 w-4" />
              </div>
              <div className="space-y-0.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Arsitektur & Pendekatan Teknis
                </div>
                <div className="text-xs sm:text-sm font-semibold text-ink">
                  {selectedProject.architecture}
                </div>
              </div>
            </div>

            {/* Implemented Features List */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Penerapan Fitur Utama
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-hairline bg-surface-elevated/40 px-3.5 py-3 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-status mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export default ProjectsSection;
