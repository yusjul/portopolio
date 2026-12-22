"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const shimmerDelay = `${((index * 2.3) % 10.5 + 0.7).toFixed(1)}s`;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={
        {
          "--shimmer-duration": "13.5s",
          "--shimmer-delay": shimmerDelay,
        } as React.CSSProperties
      }
      className="glass-surface glass-shimmer glass-interactive group flex w-full flex-col rounded-2xl p-2 sm:p-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
    >
      {/* Thumbnail Frame with Recessed Glass Rim */}
      <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl border border-blue-500/15 bg-slate-200/60 dark:border-blue-200/[0.11] dark:bg-[#070d1b]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Tangkapan layar ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/32 via-transparent to-white/10 dark:from-[#060b16]/65 dark:via-transparent dark:to-white/[0.04]"
        />

        <span className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5 inline-flex max-w-[calc(100%-46px)] truncate items-center rounded-full border border-white/70 bg-white/84 px-2 py-0.5 sm:px-2.5 text-[10px] sm:text-[11px] font-medium tracking-tight text-blue-950 shadow-sm backdrop-blur-md dark:border-blue-200/22 dark:bg-[#081022]/78 dark:text-slate-100">
          {project.category}
        </span>

        <span className="absolute right-2 top-2 sm:right-2.5 sm:top-2.5 inline-flex items-center rounded-full border border-white/60 bg-white/80 px-1.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-semibold text-blue-700 backdrop-blur-md dark:border-blue-200/20 dark:bg-[#081022]/78 dark:text-blue-300">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Card Body */}
      <div className="relative z-10 mt-2.5 sm:mt-3.5 flex w-full items-start justify-between gap-2 sm:gap-3 px-0.5 sm:px-1 pb-0.5 sm:pb-1">
        <div className="min-w-0 space-y-0.5 sm:space-y-1">
          <h3 className="truncate text-[13px] sm:text-[15px] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-200">
            {project.title}
          </h3>
          <p className="truncate text-[11.5px] sm:text-[13px] text-muted">
            {project.subtitle || project.category}
          </p>
        </div>

        <span className="glass-blue-arrow mt-0.5 inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-blue-700 transition-all duration-300 group-hover:border-blue-500/45 group-hover:bg-blue-500/15 dark:text-blue-200 dark:group-hover:border-blue-300/45 dark:group-hover:bg-blue-500/25 dark:group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.button>
  );
}

export default ProjectCard;
