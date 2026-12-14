"use client";

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-[100] bg-paper/92 backdrop-blur-sm border-b border-rule">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-xs uppercase tracking-[0.18em] text-ink font-medium cursor-pointer"
        >
          Yusuf Julian
        </button>

        <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          Makassar, ID
        </span>

        <div className="flex items-center gap-6">
          <nav aria-label="Navigasi utama" className="hidden sm:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive ? 'text-terracotta font-medium' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <span className="hidden sm:inline-block h-3 w-px bg-rule" aria-hidden="true" />

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileOpen}
              className="inline-flex sm:hidden h-8 w-8 items-center justify-center border border-rule text-ink-secondary hover:text-ink cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="sm:hidden border-t border-rule bg-paper px-5 py-3">
          <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-rule">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:text-ink cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
