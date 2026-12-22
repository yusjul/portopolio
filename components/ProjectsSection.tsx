"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import Modal from "./ui/Modal";
import ProjectCard from "./ProjectCard";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Semua");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] || 0) + 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section
      id="karya"
      className="mx-auto w-full max-w-[1040px] scroll-mt-24 px-4 sm:px-6 py-10 sm:py-14 space-y-6"
    >
      {/* Section Heading + View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="glass-blue-bar h-[3px] w-9 rounded-full" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">
            Arsip <span className="glass-blue-text">Karya</span>
          </h2>
          <p className="text-sm text-muted">
            Klik kartu mana saja untuk melihat detail fitur dan tangkapan layar penuh ({filteredProjects.length} proyek)
          </p>
        </div>

        {/* Frosted Glass Grid / List Switcher */}
        <div className="glass-chip inline-flex w-fit items-center gap-1 rounded-full p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-pressed={viewMode === "grid"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              viewMode === "grid"
                ? "glass-btn-primary text-white"
                : "text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-pressed={viewMode === "list"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              viewMode === "list"
                ? "glass-btn-primary text-white"
                : "text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Daftar</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter kategori proyek"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const count = categoryCounts[category] || 0;
          if (category !== "Semua" && count === 0) return null;
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? "glass-btn-primary text-white"
                  : "glass-chip text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[10.5px] ${
                  isActive ? "text-blue-100" : "text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State / Grid / List */}
      {filteredProjects.length === 0 ? (
        <div className="glass-surface rounded-2xl py-16 text-center text-sm text-muted">
          Belum ada proyek yang ditampilkan pada kategori ini.
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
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
        <div className="glass-surface rounded-2xl divide-y divide-blue-500/12 dark:divide-blue-200/[0.08]">
          {filteredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group relative z-10 flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-colors hover:bg-blue-500/[0.05] dark:hover:bg-blue-200/[0.04] cursor-pointer"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-300 w-6 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm sm:text-base font-bold text-ink transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-200">
                    {project.title}
                  </div>
                  <div className="truncate text-xs text-muted">
                    {project.subtitle || project.category}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden md:inline-flex rounded-full border border-blue-500/15 bg-blue-500/[0.06] px-2.5 py-0.5 text-[11px] text-slate-700 dark:border-blue-200/15 dark:bg-blue-300/[0.06] dark:text-slate-300">
                  {project.category}
                </span>
                <span className="glass-blue-arrow inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-blue-700 transition-all group-hover:border-blue-500/45 dark:text-blue-200">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Project Detail Frosted Glass Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ""}
        subtitle={
          selectedProject
            ? `${selectedProject.category}${
                selectedProject.subtitle ? ` — ${selectedProject.subtitle}` : ""
              }`
            : ""
        }
        image={selectedProject?.image || ""}
        techStack={selectedProject?.stack || []}
      >
        {selectedProject && (
          <div className="space-y-6">
            {selectedProject.summary && (
              <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200/90 leading-relaxed">
                {selectedProject.summary}
              </p>
            )}

            {selectedProject.features.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                  Penerapan Fitur
                </h4>
                <ul className="divide-y divide-blue-500/12 rounded-2xl border border-blue-500/14 bg-white/60 px-4 dark:divide-blue-200/[0.08] dark:border-blue-200/[0.1] dark:bg-[#081022]/55 text-sm text-slate-700 dark:text-slate-300">
                  {selectedProject.features.map((feature, i) => (
                    <li
                      key={feature}
                      className="py-3 flex items-baseline gap-3 leading-relaxed"
                    >
                      <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-300 shrink-0">
                        {String(i + 1).padStart(2, "0")}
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
