"use client";

import React, { useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolio';
import Modal from './ui/Modal';
import ProjectCard from './ProjectCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] || 0) + 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section id="karya" className="border-t border-rule py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        {/* Archive Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rule pb-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink font-medium">
              Arsip ({String(filteredProjects.length).padStart(2, '0')})
            </span>

            <span className="hidden sm:inline-block h-3 w-px bg-rule" aria-hidden="true" />

            <div
              role="tablist"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const count = categoryCounts[category] || 0;
                if (category !== 'Semua' && count === 0) return null;
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'text-terracotta font-medium underline underline-offset-4'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {category}{' '}
                    <span className="font-mono text-[10px] opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid / List View Switcher */}
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`cursor-pointer transition-colors ${
                viewMode === 'grid' ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Grid
            </button>
            <span className="text-rule-strong">/</span>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`cursor-pointer transition-colors ${
                viewMode === 'list' ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Daftar
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-rule text-sm text-ink-muted">
            Belum ada proyek yang ditampilkan pada kategori ini.
          </div>
        ) : viewMode === 'grid' ? (
          /* Editorial Exhibition Plate Grid */
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-10 sm:gap-y-14 pb-10 md:pb-0">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          /* Swiss Typographic Index Table */
          <div className="divide-y divide-rule border-b border-rule">
            {filteredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group w-full py-4 grid grid-cols-12 gap-3 items-baseline text-left hover:bg-mat/60 px-2 -mx-2 transition-colors cursor-pointer"
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-xs text-terracotta">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="col-span-10 sm:col-span-4 font-serif text-lg sm:text-xl text-ink group-hover:text-terracotta transition-colors">
                  {project.title}
                </span>
                <span className="col-span-6 sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  {project.subtitle || project.category}
                </span>
                <span className="col-span-6 sm:col-span-4 font-mono text-[11px] text-ink-muted truncate text-right sm:text-left">
                  {project.stack.slice(0, 4).join(' / ')}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Exhibition Sheet Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={
          selectedProject
            ? `${selectedProject.category}${selectedProject.subtitle ? ` — ${selectedProject.subtitle}` : ''}`
            : ''
        }
        image={selectedProject?.image || ''}
        techStack={selectedProject?.stack || []}
      >
        {selectedProject && (
          <div className="space-y-6">
            {selectedProject.summary && (
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {selectedProject.summary}
              </p>
            )}

            {selectedProject.features.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                  Penerapan Fitur
                </h4>
                <ul className="divide-y divide-rule border-t border-b border-rule text-sm text-ink-secondary">
                  {selectedProject.features.map((feature, i) => (
                    <li key={feature} className="py-2.5 flex items-baseline gap-3 leading-relaxed">
                      <span className="font-mono text-[11px] text-terracotta shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}

export default ProjectsSection;
