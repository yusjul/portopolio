"use client";

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[110] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-ink dark:bg-accent"
        style={{ scaleX }}
      />
    </div>
  );
}

export default ScrollProgress;
