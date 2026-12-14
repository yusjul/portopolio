import React from 'react';
import { PROFILE, STACK_GROUPS, TIMELINE } from '@/data/portfolio';

export function AboutSection() {
  return (
    <section id="tentang" className="py-16 sm:py-24 border-t border-hairline">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
        {/* Left: Short human bio */}
        <div className="md:col-span-5 space-y-3">
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
            Tentang
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {PROFILE.about}
          </p>
        </div>

        {/* Right: Quiet structured stack & timeline */}
        <div className="md:col-span-7 space-y-10">
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Teknologi
            </h3>
            <dl className="divide-y divide-hairline border-t border-b border-hairline">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="text-ink-muted">{group.label}</dt>
                  <dd className="sm:col-span-2 text-ink-secondary">{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Perjalanan
            </h3>
            <ol className="divide-y divide-hairline border-t border-b border-hairline">
              {TIMELINE.map((item) => (
                <li
                  key={item.year}
                  className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <span className="font-mono text-xs text-ink-muted pt-0.5">
                    {item.year}
                  </span>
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
