"use client";

import React, { useMemo, useState } from 'react';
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
    <section id="karya" className="py-12 sm:py-16 border-t border-hairline">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
        {/* Clean Header + Quiet Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
            Karya
          </h2>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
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
                  className={`pb-1 text-sm transition-colors cursor-pointer border-b ${
                    isActive
                      ? 'border-ink text-ink font-medium'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}{' '}
                  <span className="font-mono text-[11px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Visual-First Screenshot Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-11">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer space-y-3"
            >
              {/* Unobstructed 16:10 Screenshot */}
              <div className="overflow-hidden rounded-xl border border-hairline bg-surface-elevated aspect-[16/10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`Tangkapan layar ${project.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              {/* Minimal 2-Line Caption */}
              <div className="space-y-1 px-0.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-ink group-hover:opacity-75 transition-opacity">
                    {project.title}
                  </h3>
                  <span className="text-xs text-ink-muted shrink-0">
                    {project.subtitle}
                  </span>
                </div>
                <p className="font-mono text-xs text-ink-muted truncate">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Crisp Project Detail Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={selectedProject?.subtitle || ''}
        image={selectedProject?.image || ''}
        techStack={selectedProject?.stack || []}
      >
        {selectedProject && (
          <div className="space-y-5">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="space-y-2.5">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Penerapan Fitur
              </h4>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {selectedProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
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
