"use client";

import React, { useEffect, useState } from 'react';
import { NAV_ITEMS, type ProjectItem } from '@/data/portfolio';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

interface PortfolioShellProps {
  projects: ProjectItem[];
}

export function PortfolioShell({ projects }: PortfolioShellProps) {
  const [activeSection, setActiveSection] = useState<string>('karya');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain min-h-screen bg-paper text-ink relative">
      <div className="relative z-10">
        <Navbar activeSection={activeSection} />
        <main>
          <HeroSection />
          <ProjectsSection projects={projects} />
          <AboutSection />
        </main>
        <ContactSection />
      </div>
    </div>
  );
}

export default PortfolioShell;
