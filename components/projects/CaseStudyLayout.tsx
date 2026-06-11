import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { type Project } from "@/lib/projects";
import { type ReactNode } from "react";

type CaseStudyLayoutProps = {
  project: Project;
  children: ReactNode;
};

export function CaseStudyLayout({ project, children }: CaseStudyLayoutProps) {
  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/#projects"
          className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          ← Back to projects
        </Link>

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
