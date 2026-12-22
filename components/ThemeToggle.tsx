"use client";

import React, { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "yusjul-theme-v3";

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({
  compact = false,
  className = "",
}: ThemeToggleProps) {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
      title={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
      className={`inline-flex items-center justify-center rounded-full border border-blue-500/18 bg-white/65 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-all hover:border-blue-500/35 hover:bg-white/90 hover:text-blue-700 dark:border-blue-200/15 dark:bg-blue-200/[0.06] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(226,238,255,0.18)] dark:hover:border-blue-300/35 dark:hover:bg-blue-400/15 dark:hover:text-white cursor-pointer ${
        compact ? "h-7.5 w-7.5" : "h-8 w-8"
      } ${className}`}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 text-blue-300" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-blue-600" />
      )}
    </button>
  );
}

export default ThemeToggle;
