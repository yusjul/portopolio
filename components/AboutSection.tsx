import React from 'react';
import { PROFILE, STACK_GROUPS, TIMELINE } from '@/data/portfolio';

export function AboutSection() {
  return (
    <section id="tentang" className="border-t border-rule py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
            Tentang
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-tight">
            Mengerjakan sistem yang rapi dan terpakai.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {PROFILE.about}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Teknologi Utama
            </h3>
            <dl className="divide-y divide-rule border-t border-b border-rule">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="font-mono text-xs text-ink-muted">{group.label}</dt>
                  <dd className="sm:col-span-2 text-ink-secondary">{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Perjalanan
            </h3>
            <ol className="divide-y divide-rule border-t border-b border-rule">
              {TIMELINE.map((item) => (
                <li
                  key={item.year}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <span className="font-mono text-xs text-ink-muted">{item.year}</span>
                  <span className="sm:col-span-2 text-ink-secondary">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
