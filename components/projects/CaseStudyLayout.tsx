import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { NavigationLink } from "@/components/ui/NavigationLink";
import { getProjectScreenshotsFromProject } from "@/lib/data/projects";
import { getProjectScreenshots } from "@/lib/project-screenshots";
import type { Project } from "@/lib/types/cms";
import { type ReactNode } from "react";

type CaseStudyLayoutProps = {
  project: Project;
  children: ReactNode;
};

export function CaseStudyLayout({ project, children }: CaseStudyLayoutProps) {
  const screenshots =
    getProjectScreenshotsFromProject(project) ?? getProjectScreenshots(project.slug);
  const cover = project.coverImage ?? screenshots?.cover;

  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-6">
        <NavigationLink
          href="/#projects"
          className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          ← Back to projects
        </NavigationLink>

        <header className="mt-8 border-b border-border pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
          {(project.links.live || project.links.video) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.live && (
                <Button href={project.links.live} variant="secondary" external>
                  Live Demo
                </Button>
              )}
              {project.links.video && (
                <Button href={project.links.video} variant="ghost" external>
                  Video Demo
                </Button>
              )}
            </div>
          )}
        </header>

        {cover && (
          <div className="relative mt-10 aspect-video overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
            <Image
              src={cover}
              alt={`${project.title} dashboard preview`}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        )}

        <div className="prose mt-10 max-w-none">{children}</div>

        <footer className="mt-16 rounded-xl border border-border bg-surface p-8 text-center">
          <h2 className="text-xl font-semibold text-foreground">
            Interested in a similar solution?
          </h2>
          <p className="mt-2 text-muted">
            Let&apos;s discuss how I can help build your next AI or SaaS product.
          </p>
          <div className="mt-6">
            <Button href="/#contact">Get in Touch</Button>
          </div>
        </footer>
      </div>
    </article>
  );
}
