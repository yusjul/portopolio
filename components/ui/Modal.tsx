"use client";

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Minimize2, X } from 'lucide-react';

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
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, zoomed]);

  const handleClose = () => {
    setZoomed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 w-full ${
              zoomed ? 'max-w-6xl' : 'max-w-3xl'
            } max-h-[90vh] overflow-y-auto rounded-2xl border border-hairline-strong bg-surface shadow-2xl transition-[max-width] duration-200`}
          >
            {/* Top Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-hairline bg-surface/95 px-5 sm:px-6 py-4 backdrop-blur-md">
              <div className="min-w-0">
                {subtitle && (
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-accent">
                    {subtitle}
                  </span>
                )}
                <h3 className="truncate font-display text-lg sm:text-xl font-bold text-ink">
                  {title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {image && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Perkecil tampilan' : 'Perbesar tangkapan layar'}
                    title={zoomed ? 'Perkecil tampilan' : 'Perbesar tangkapan layar'}
                    className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-hairline bg-surface-elevated px-3 font-mono text-[11px] text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
                  >
                    {zoomed ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" />
                        <span>Normal</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Perbesar</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Tutup detail proyek"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-surface-elevated text-ink-secondary hover:border-hairline-strong hover:text-ink transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 space-y-6">
              {image && (
                <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-elevated">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`Tangkapan layar ${title}`}
                    className="w-full h-auto max-h-[65vh] object-contain bg-surface-elevated"
                  />
                </div>
              )}

              <div>{children}</div>

              {techStack && techStack.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-hairline">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Detail Teknologi yang Digunakan
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-hairline bg-surface-elevated px-3 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
