"use client";

import React from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains('dark');
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('yusjul-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Ubah tema tampilan"
      title="Ubah tema terang / gelap"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
    >
      <Sun className="h-4 w-4 hidden dark:block" aria-hidden="true" />
      <Moon className="h-4 w-4 block dark:hidden" aria-hidden="true" />
    </button>
  );
}

export default ThemeToggle;
