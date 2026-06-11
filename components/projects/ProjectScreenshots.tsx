import Image from "next/image";
import { getProjectScreenshots } from "@/lib/project-screenshots";

type ProjectScreenshotsProps = {
  slug: string;
};

export function ProjectScreenshots({ slug }: ProjectScreenshotsProps) {
  const screenshots = getProjectScreenshots(slug);

  if (!screenshots) {
    return null;
  }

  return (
    <div className="not-prose my-8 grid gap-6 sm:grid-cols-2">
      {screenshots.items.map((screenshot) => (
        <figure
          key={screenshot.src}
          className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
        >
          <div className="relative aspect-video bg-surface">
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <figcaption className="border-t border-border px-4 py-3 text-sm font-medium text-foreground">
            {screenshot.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
