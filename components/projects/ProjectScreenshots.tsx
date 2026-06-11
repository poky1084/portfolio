import Image from "next/image";
import { getProjectBySlug, getProjectScreenshotsFromProject } from "@/lib/data/projects";
import { getProjectScreenshots } from "@/lib/project-screenshots";

type ProjectScreenshotsProps = {
  slug: string;
};

export async function ProjectScreenshots({ slug }: ProjectScreenshotsProps) {
  const project = await getProjectBySlug(slug, { includeDrafts: true });
  const fromProject = project ? getProjectScreenshotsFromProject(project) : undefined;
  const screenshots = fromProject ?? getProjectScreenshots(slug);

  if (!screenshots?.items.length) {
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
