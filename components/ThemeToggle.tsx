"use client";

import React from 'react';

export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains('dark');
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('yusjul-editorial-theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Ubah mode warna"
      className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors cursor-pointer"
    >
      <span className="hidden dark:inline">Terang</span>
      <span className="inline dark:hidden">Gelap</span>
    </button>
  );
}

export default ThemeToggle;
