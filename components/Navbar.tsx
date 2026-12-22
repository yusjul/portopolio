"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  activeSection: string;
}

const QUICK_NAV = [
  { id: "beranda", label: "Beranda" },
  ...NAV_ITEMS,
] as const;

function NineDotGridIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="3.5" cy="3.5" r="1.35" />
      <circle cx="9" cy="3.5" r="1.35" />
      <circle cx="14.5" cy="3.5" r="1.35" />
      <circle cx="3.5" cy="9" r="1.35" />
      <circle cx="9" cy="9" r="1.35" />
      <circle cx="14.5" cy="9" r="1.35" />
      <circle cx="3.5" cy="14.5" r="1.35" />
      <circle cx="9" cy="14.5" r="1.35" />
      <circle cx="14.5" cy="14.5" r="1.35" />
    </svg>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`glass-blue-well group-hover:border-blue-400/50 relative inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-[1.03] ${
        compact ? "h-7.5 w-7.5" : "h-9 w-9"
      }`}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`transition-all duration-300 ${compact ? "h-5 w-5" : "h-6 w-6"}`}
      >
        <defs>
          <linearGradient id="porto-yj-y-light" x1="6" y1="8" x2="20" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="porto-yj-y-dark" x1="6" y1="8" x2="20" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e2eeff" />
            <stop offset="100%" stopColor="#93c5fd" />
          </linearGradient>
          <linearGradient id="porto-yj-j-glass" x1="16" y1="8" x2="29" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="32%" stopColor="#60a5fa" />
            <stop offset="70%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>

        <path
          d="M6.2 8H10.5L13.8 15.8L17.8 8H21.8L15.6 19.8L13.7 28H9.6L11.5 19.8L6.2 8Z"
          fill="url(#porto-yj-y-light)"
          className="dark:hidden"
        />
        <path
          d="M6.2 8H10.5L13.8 15.8L17.8 8H21.8L15.6 19.8L13.7 28H9.6L11.5 19.8L6.2 8Z"
          fill="url(#porto-yj-y-dark)"
          className="hidden dark:block"
        />
        <path
          d="M23.6 8H29.8L29.0 11.4H26.7L24.2 22.3C23.3 26.2 20.6 28.4 16.5 28.2L15.8 28.1L16.7 24.4L17.6 24.5C19.4 24.7 20.3 23.7 20.7 21.8L23.1 11.4H22.8L23.6 8Z"
          fill="url(#porto-yj-j-glass)"
        />
        <path
          d="M24.2 9.1H28.9"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Navbar({ activeSection }: NavbarProps) {
  const [isCompact, setIsCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const updateNavState = () => {
      rafRef.current = null;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 48) {
        setIsCompact(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 14 && currentY > 72) {
        setIsCompact(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -14) {
        setIsCompact(false);
        lastScrollYRef.current = currentY;
      }
    };

    const handleScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const onClickOutside = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (id === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed inset-x-0 top-3.5 sm:top-4 z-[100] px-4 pointer-events-none transition-opacity duration-200">
      <div
        ref={navContainerRef}
        className="mx-auto flex flex-col items-center pointer-events-auto"
      >
        <nav
          aria-label="Navigasi utama"
          style={
            {
              "--shimmer-duration": "15s",
              "--shimmer-delay": "2s",
            } as React.CSSProperties
          }
          className={`glass-nav glass-shimmer relative flex items-center justify-between rounded-full transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCompact
              ? "w-full max-w-[188px] sm:max-w-[200px] px-1.5 py-1.5"
              : "w-full max-w-[1040px] px-3 sm:px-4 py-2"
          }`}
        >
          {/* Left: Sculpted YJ Monogram (+ Yusjul when Wide) */}
          <button
            type="button"
            onClick={() => handleNavClick("beranda")}
            aria-label="Kembali ke atas"
            className="relative z-10 flex shrink-0 items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <BrandMark compact={isCompact} />
            {!isCompact && (
              <span className="font-display text-sm sm:text-[15px] font-bold tracking-[-0.02em] text-ink">
                Yusjul
              </span>
            )}
          </button>

          {/* Center: Centered "Yusjul" when Compact, Desktop Links when Wide */}
          {isCompact ? (
            <button
              type="button"
              onClick={() => setIsCompact(false)}
              title="Perluas navigasi"
              className="relative z-10 flex-1 truncate px-2 text-center font-display text-[13.5px] font-bold tracking-[-0.02em] text-ink transition-colors hover:text-blue-600 dark:hover:text-blue-300 cursor-pointer"
            >
              Yusjul
            </button>
          ) : (
            <div className="relative z-10 hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-blue-500/12 text-blue-700 dark:bg-blue-400/15 dark:text-blue-200"
                        : "text-slate-600 hover:bg-blue-500/[0.08] hover:text-blue-700 dark:text-slate-300/85 dark:hover:bg-blue-200/[0.08] dark:hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Right: Let's Talk + Theme Toggle (Wide) + 9-Dot Grid Button */}
          <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
            {!isCompact && (
              <>
                <button
                  type="button"
                  onClick={() => handleNavClick("kontak")}
                  className="glass-btn-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white whitespace-nowrap cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <ThemeToggle />
              </>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className={`inline-flex items-center justify-center rounded-full border transition-all cursor-pointer ${
                isCompact ? "h-7.5 w-7.5" : "h-8 w-8"
              } ${
                menuOpen
                  ? "border-blue-500/35 bg-blue-500/15 text-blue-700 dark:border-blue-300/35 dark:bg-blue-500/20 dark:text-blue-100"
                  : "border-transparent text-slate-700 hover:border-blue-500/20 hover:bg-blue-500/[0.08] hover:text-blue-700 dark:text-slate-200/90 dark:hover:border-blue-200/15 dark:hover:bg-blue-200/[0.08] dark:hover:text-white"
              }`}
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <NineDotGridIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Clean 2x2 Quick Navigation Glass Popover (No Duplicates) */}
        {menuOpen && (
          <div
            role="menu"
            className="glass-modal mt-2.5 w-full max-w-[320px] sm:max-w-[344px] rounded-2xl p-3 text-left"
          >
            <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Quick Navigation
              </span>
              <span className="font-mono text-[11px] text-blue-600 dark:text-blue-300/85">
                porto.yusjul.xyz
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {QUICK_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavClick(item.id)}
                  className="glass-chip flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium text-ink cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
