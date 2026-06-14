"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";

const ZOOM_LEVELS = [1, 1.5, 2] as const;

type ImageLightboxProps = {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  caption?: string;
  onPrevious?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
};

export function ImageLightbox({
  isOpen,
  onClose,
  src,
  alt,
  caption,
  onPrevious,
  onNext,
  currentIndex,
  totalCount,
}: ImageLightboxProps) {
  const [zoomIndex, setZoomIndex] = useState(0);
  const zoom = ZOOM_LEVELS[zoomIndex];
  const hasNavigation = totalCount !== undefined && totalCount > 1 && onPrevious && onNext;

  const resetZoom = useCallback(() => setZoomIndex(0), []);

  const zoomIn = useCallback(() => {
    setZoomIndex((index) => Math.min(index + 1, ZOOM_LEVELS.length - 1));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomIndex((index) => Math.max(index - 1, 0));
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setZoomIndex(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onPrevious?.();
        resetZoom();
      } else if (event.key === "ArrowRight") {
        onNext?.();
        resetZoom();
      } else if (event.key === "+" || event.key === "=") {
        zoomIn();
      } else if (event.key === "-") {
        zoomOut();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrevious, resetZoom, zoomIn, zoomOut]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={caption ?? alt}
          onClick={onClose}
        >
          <motion.div
            className="relative flex h-full w-full max-w-6xl flex-col"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              {caption ? (
                <p className="truncate text-sm font-medium text-white sm:text-base">{caption}</p>
              ) : (
                <span />
              )}
              <div className="flex shrink-0 items-center gap-2">
                <ToolbarButton label="Zoom out" onClick={zoomOut} disabled={zoomIndex === 0}>
                  −
                </ToolbarButton>
                <span className="min-w-12 text-center text-xs font-medium text-white/80">
                  {Math.round(zoom * 100)}%
                </span>
                <ToolbarButton
                  label="Zoom in"
                  onClick={zoomIn}
                  disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                >
                  +
                </ToolbarButton>
                <ToolbarButton label="Close" onClick={onClose}>
                  ✕
                </ToolbarButton>
              </div>
            </div>

            <div className="relative min-h-0 flex-1 overflow-auto rounded-xl bg-black/40">
              <div
                className="flex min-h-full min-w-full items-center justify-center p-2"
                style={{
                  width: zoom > 1 ? `${zoom * 100}%` : "100%",
                  height: zoom > 1 ? `${zoom * 100}%` : "100%",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[calc(100vh-10rem)] w-auto max-w-full rounded-lg object-contain"
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: "center center",
                  }}
                  draggable={false}
                />
              </div>
            </div>

            {hasNavigation && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <ToolbarButton label="Previous image" onClick={onPrevious}>
                  ← Previous
                </ToolbarButton>
                <span className="text-xs font-medium text-white/80">
                  {currentIndex! + 1} / {totalCount}
                </span>
                <ToolbarButton label="Next image" onClick={onNext}>
                  Next →
                </ToolbarButton>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type ToolbarButtonProps = {
  children: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function ToolbarButton({ children, label, onClick, disabled = false }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
    >
      {children}
    </button>
  );
}
