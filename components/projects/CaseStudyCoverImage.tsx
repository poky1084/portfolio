"use client";

import { ImageLightbox } from "@/components/ui/ImageLightbox";
import Image from "next/image";
import { useState } from "react";

type CaseStudyCoverImageProps = {
  src: string;
  alt: string;
  caption: string;
};

export function CaseStudyCoverImage({ src, alt, caption }: CaseStudyCoverImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group relative mt-10 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-surface text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={`View full screen: ${caption}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          priority
          sizes="(max-width: 896px) 100vw, 896px"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            Click to enlarge
          </span>
        </span>
      </button>

      <ImageLightbox
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        src={src}
        alt={alt}
        caption={caption}
      />
    </>
  );
}
