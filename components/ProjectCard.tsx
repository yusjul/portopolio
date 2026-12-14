"use client";

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Image drifts slightly inside its fixed frame while the card crosses the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <article
      ref={ref}
      onClick={() => onOpen(project)}
      className="group cursor-pointer space-y-2 sm:space-y-3 max-md:even:mt-10"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] text-ink-muted">
        <span className="text-terracotta font-medium">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="uppercase tracking-[0.1em] truncate">
          {project.subtitle || project.category}
        </span>
      </div>

      <div className="border border-rule bg-mat p-1.5 sm:p-3.5 transition-colors duration-300 group-hover:border-rule-strong">
        <motion.div
          initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-rule/80 bg-sheet"
        >
          <motion.img
            src={project.image}
            alt={`Tangkapan layar ${project.title}`}
            loading="lazy"
            style={reduceMotion ? undefined : { y: imageY, scale: 1.18 }}
            className="h-full w-full object-cover object-top will-change-transform"
          />
        </motion.div>
      </div>

      <div className="space-y-0.5 pt-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-serif text-base sm:text-2xl font-normal leading-tight text-ink group-hover:text-terracotta transition-colors">
            {project.title}
          </h2>
          <span className="hidden sm:inline font-mono text-[11px] text-ink-muted shrink-0 group-hover:text-ink transition-colors">
            Detail →
          </span>
        </div>
        <p className="font-mono text-[10px] sm:text-[11px] text-ink-muted truncate">
          {project.stack.slice(0, 3).join(' / ')}
        </p>
      </div>
    </article>
  );
}

export default ProjectCard;
