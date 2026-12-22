"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, Minimize2, X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  image?: string;
  techStack?: string[];
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  image,
  techStack,
  children,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, zoomed]);

  if (!isOpen) return null;

  const handleClose = () => {
    setZoomed(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-slate-950/65 backdrop-blur-md"
      />

      <div
        className={`glass-modal relative z-10 w-full ${
          zoomed ? "max-w-5xl" : "max-w-3xl"
        } max-h-[90vh] overflow-y-auto rounded-[24px] transition-[max-width] duration-300 no-scrollbar`}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-blue-500/14 bg-white/80 px-5 sm:px-6 py-4 backdrop-blur-xl dark:border-blue-200/[0.1] dark:bg-[#091224]/85">
          <div className="min-w-0">
            {subtitle && (
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-blue-600 dark:text-blue-300">
                {subtitle}
              </span>
            )}
            <h3 className="truncate font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {image && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="glass-chip hidden sm:inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-300" />
                    <span>Normal</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-300" />
                    <span>Perbesar</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup"
              className="glass-chip inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative z-10 p-5 sm:p-7 space-y-6">
          {image && (
            <div className="overflow-hidden rounded-2xl border border-blue-500/15 bg-slate-200/50 p-2 sm:p-2.5 dark:border-blue-200/[0.12] dark:bg-[#060c19]/80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={`Tangkapan layar ${title}`}
                className="w-full h-auto max-h-[62vh] rounded-xl object-contain"
              />
            </div>
          )}

          <div>{children}</div>

          {techStack && techStack.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                Teknologi Proyek
              </span>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip rounded-full px-3 py-1 font-mono text-[11.5px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
