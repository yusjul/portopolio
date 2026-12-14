"use client";

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolio';
import Modal from './ui/Modal';

function sanitizeUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return url;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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
              01 — Karya Terpilih
            </div>
            <h2 className="text-section-title text-ink">
              Proyek & eksperimen teknis
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Aplikasi web, perangkat utilitas, dan eksplorasi sistem yang dibangun untuk menyelesaikan kebutuhan nyata.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline bg-surface p-1.5 w-fit"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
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
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const safeDemo = sanitizeUrl(project.demoUrl);
            const safeGithub = sanitizeUrl(project.githubUrl);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface hover:border-hairline-strong transition-all duration-300 hover:-translate-y-0.5 cursor-pointer shadow-2xs hover:shadow-md"
              >
                {/* Clean Thumbnail Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface-elevated">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Category & Live Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-black/65 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                      {project.tag}
                    </span>
                    {safeDemo && (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 px-2 py-1 font-mono text-[10px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    )}
                  </div>
                </div>

                {/* Structured Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-ink group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>
                  </div>

                  {/* Stack & Action Row */}
                  <div className="space-y-3 pt-2 border-t border-hairline">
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

                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink-muted group-hover:text-ink transition-colors">
                        Lihat studi kasus
                      </span>
                      <div
                        className="flex items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {safeGithub && (
                          <a
                            href={safeGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub ${project.title}`}
                            title="GitHub Repository"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-surface-elevated text-ink-muted hover:text-ink hover:border-hairline-strong transition-colors"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {safeDemo && (
                          <a
                            href={safeDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live Demo ${project.title}`}
                            title="Buka Live Demo"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-surface-elevated text-ink-muted hover:text-accent hover:border-hairline-strong transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={selectedProject?.tag || ''}
        image={selectedProject?.image || ''}
        techStack={selectedProject?.stack || []}
      >
        {selectedProject && (
          <div className="space-y-6">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {selectedProject.desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-hairline bg-surface-elevated/60 p-4 space-y-1.5">
                <h4 className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Masalah
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>
              <div className="rounded-xl border border-hairline bg-surface-elevated/60 p-4 space-y-1.5">
                <h4 className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Solusi
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
              <div className="rounded-xl border border-hairline bg-accent-soft p-4 space-y-1.5">
                <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  Hasil
                </h4>
                <p className="text-xs sm:text-sm font-medium text-ink leading-relaxed">
                  {selectedProject.result}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-hairline">
              {sanitizeUrl(selectedProject.demoUrl) && (
                <a
                  href={sanitizeUrl(selectedProject.demoUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-canvas hover:opacity-90 transition-opacity"
                >
                  <span>Buka Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {sanitizeUrl(selectedProject.githubUrl) && (
                <a
                  href={sanitizeUrl(selectedProject.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-hairline-strong bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export default ProjectsSection;
