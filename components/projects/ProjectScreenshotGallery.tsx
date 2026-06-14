"use client";

import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { type ProjectScreenshot } from "@/lib/project-screenshots";
import Image from "next/image";
import { useState } from "react";

type ProjectScreenshotGalleryProps = {
  items: ProjectScreenshot[];
};

export function ProjectScreenshotGallery({ items }: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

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
              onClick={() => setActiveIndex(index)}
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

      {activeItem && activeIndex !== null && (
        <ImageLightbox
          isOpen
          onClose={() => setActiveIndex(null)}
          src={activeItem.src}
          alt={activeItem.alt}
          caption={activeItem.caption}
          currentIndex={activeIndex}
          totalCount={items.length}
          onPrevious={() =>
            setActiveIndex((index) =>
              index === null ? null : index === 0 ? items.length - 1 : index - 1,
            )
          }
          onNext={() =>
            setActiveIndex((index) =>
              index === null ? null : index === items.length - 1 ? 0 : index + 1,
            )
          }
        />
      )}
    </>
  );
}
