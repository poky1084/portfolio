import { ProjectScreenshotGallery } from "@/components/projects/ProjectScreenshotGallery";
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

  return <ProjectScreenshotGallery items={screenshots.items} />;
}
