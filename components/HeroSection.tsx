"use client";

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Headline and intro drift at different speeds as the hero scrolls away
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const introY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <section ref={ref} id="beranda" className="pt-12 pb-10 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
          <motion.div
            style={reduceMotion ? undefined : { y: headlineY, opacity: fade }}
            className="lg:col-span-8 space-y-4"
          >
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {PROFILE.fullName} — {PROFILE.role}
            </p>
            <h1 className="font-serif text-[2.35rem] sm:text-5xl lg:text-[3.6rem] font-normal tracking-[-0.02em] text-ink leading-[1.05]">
              {PROFILE.headlinePre}
              <em className="italic text-terracotta">{PROFILE.headlineItalic}</em>
              {PROFILE.headlinePost}
            </h1>
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { y: introY }}
            className="lg:col-span-4 space-y-5 lg:pb-1"
          >
            <p className="text-sm text-ink-secondary leading-relaxed">
              {PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 text-ink border-b border-rule-strong pb-0.5 hover:border-terracotta hover:text-terracotta transition-colors"
              >
                Email
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
