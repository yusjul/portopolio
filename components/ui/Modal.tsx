"use client";

import React, { useEffect, useState } from 'react';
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
        if (zoomed) setZoomed(false);
        else onClose();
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
        className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
      />

      <div
        className={`relative z-10 w-full ${
          zoomed ? 'max-w-6xl' : 'max-w-3xl'
        } max-h-[90vh] overflow-y-auto border border-rule-strong bg-sheet shadow-2xl transition-[max-width] duration-200`}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-rule bg-sheet/95 px-5 sm:px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            {subtitle && (
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta">
                {subtitle}
              </span>
            )}
            <h3 className="truncate font-serif text-xl sm:text-2xl font-normal text-ink">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {image && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="hidden sm:inline-flex h-8 items-center gap-1.5 border border-rule px-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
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
              aria-label="Tutup"
              className="flex h-8 w-8 items-center justify-center border border-rule text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {image && (
            <div className="border border-rule bg-mat p-2 sm:p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={`Tangkapan layar ${title}`}
                className="w-full h-auto max-h-[64vh] object-contain border border-rule/80 bg-sheet"
              />
            </div>
          )}

          <div>{children}</div>

          {techStack && techStack.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
                Teknologi
              </span>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-rule bg-mat px-2.5 py-1 font-mono text-xs text-ink-secondary"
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
