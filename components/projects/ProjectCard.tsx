import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getProjectScreenshots } from "@/lib/project-screenshots";
import { type Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isComingSoon = project.status === "coming-soon";
  const caseStudyHref = `/projects/${project.slug}`;
  const screenshots = getProjectScreenshots(project.slug);

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-shadow ${
        isComingSoon
          ? "border-border opacity-80"
          : "border-border hover:border-gray-300 hover:shadow-sm"
      }`}
    >
      {screenshots?.cover && !isComingSoon && (
        <Link href={caseStudyHref} className="block">
          <div className="relative aspect-video bg-surface">
            <Image
              src={screenshots.cover}
              alt={`${project.title} preview`}
              fill
              className="object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          {isComingSoon ? (
            <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
          ) : (
            <h3 className="text-xl font-semibold text-foreground">
              <Link
                href={caseStudyHref}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h3>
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
          {!isComingSoon && (
            <Button href={caseStudyHref}>View Case Study</Button>
          )}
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
