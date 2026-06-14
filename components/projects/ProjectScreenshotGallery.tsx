"use client";

import { type ProjectScreenshot } from "@/lib/project-screenshots";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type ProjectScreenshotGalleryProps = {
  items: ProjectScreenshot[];
};

const ZOOM_LEVELS = [1, 1.5, 2] as const;

export function ProjectScreenshotGallery({ items }: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomIndex, setZoomIndex] = useState(0);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const zoom = ZOOM_LEVELS[zoomIndex];

  const close = useCallback(() => {
    setActiveIndex(null);
    setZoomIndex(0);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => {
      if (index === null) return null;
      return index === 0 ? items.length - 1 : index - 1;
    });
    setZoomIndex(0);
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => {
      if (index === null) return null;
      return index === items.length - 1 ? 0 : index + 1;
    });
    setZoomIndex(0);
  }, [items.length]);

  const zoomIn = useCallback(() => {
    setZoomIndex((index) => Math.min(index + 1, ZOOM_LEVELS.length - 1));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomIndex((index) => Math.max(index - 1, 0));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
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
  }, [activeIndex, close, showNext, showPrevious, zoomIn, zoomOut]);

  return (
    <>
      <div className="not-prose my-8 grid gap-6 sm:grid-cols-2">
        {items.map((screenshot, index) => (
          <figure
            key={screenshot.src}
            className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => {
                setActiveIndex(index);
                setZoomIndex(0);
              }}
              className="group relative block aspect-video w-full cursor-zoom-in bg-surface text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={`View ${screenshot.caption}`}
            >
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  Click to enlarge
                </span>
              </span>
            </button>
            <figcaption className="border-t border-border px-4 py-3 text-sm font-medium text-foreground">
              {screenshot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            onClick={close}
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
                <p className="truncate text-sm font-medium text-white sm:text-base">
                  {activeItem.caption}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <ToolbarButton
                    label="Zoom out"
                    onClick={zoomOut}
                    disabled={zoomIndex === 0}
                  >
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
                  <ToolbarButton label="Close" onClick={close}>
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
                    src={activeItem.src}
                    alt={activeItem.alt}
                    className="max-h-[calc(100vh-10rem)] w-auto max-w-full rounded-lg object-contain"
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: "center center",
                    }}
                    draggable={false}
                  />
                </div>
              </div>

              {items.length > 1 && (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <ToolbarButton label="Previous screenshot" onClick={showPrevious}>
                    ← Previous
                  </ToolbarButton>
                  <span className="text-xs font-medium text-white/80">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <ToolbarButton label="Next screenshot" onClick={showNext}>
                    Next →
                  </ToolbarButton>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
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
