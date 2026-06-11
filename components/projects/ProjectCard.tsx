import { Button } from "@/components/ui/Button";
import { type Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isComingSoon = project.status === "coming-soon";

  return (
    <article
      className={`flex h-full flex-col rounded-xl border bg-white p-6 transition-shadow ${
        isComingSoon
          ? "border-border opacity-80"
          : "border-border hover:border-gray-300 hover:shadow-sm"
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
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
        {project.links.caseStudy && !isComingSoon && (
          <Button href={project.links.caseStudy}>Case Study</Button>
        )}
        {project.links.video && (
          <Button href={project.links.video} variant="ghost" external>
            Video Demo
          </Button>
        )}
        {isComingSoon && (
          <span className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted">
            Case Study
          </span>
        )}
      </div>
    </article>
  );
}
