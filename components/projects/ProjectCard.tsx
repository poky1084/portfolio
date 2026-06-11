import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { NavigationLink } from "@/components/ui/NavigationLink";
import { getProjectScreenshotsFromProject } from "@/lib/data/projects";
import type { Project } from "@/lib/types/cms";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isComingSoon = project.status === "coming-soon";
  const hasSlug = Boolean(project.slug);
  const caseStudyHref = hasSlug ? `/projects/${project.slug}` : "#";
  const screenshots = getProjectScreenshotsFromProject(project);
  const cover = project.coverImage ?? screenshots?.cover;

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-shadow ${
        isComingSoon
          ? "border-border opacity-80"
          : "border-border hover:border-gray-300 hover:shadow-sm"
      }`}
    >
      {cover && !isComingSoon && hasSlug && (
        <NavigationLink href={caseStudyHref} className="block">
          <div className="relative aspect-video bg-surface">
            <Image
              src={cover}
              alt={`${project.title} preview`}
              fill
              className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </NavigationLink>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
        {isComingSoon ? (
          <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
        ) : hasSlug ? (
          <h3 className="text-xl font-semibold text-foreground">
            <NavigationLink href={caseStudyHref} className="transition-colors hover:text-accent">
              {project.title}
            </NavigationLink>
          </h3>
        ) : (
          <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
        )}
          {isComingSoon && (
            <span className="shrink-0 rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-muted">
              Coming Soon
            </span>
          )}
        </div>

        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.links.live && (
            <Button href={project.links.live} variant="secondary" external>
              Live Demo
            </Button>
          )}
          {!isComingSoon && hasSlug && <Button href={caseStudyHref}>View Case Study</Button>}
          {project.links.video && (
            <Button href={project.links.video} variant="ghost" external>
              Video Demo
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
