import { ProjectCard } from "@/components/projects/ProjectCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { getProjects } from "@/lib/data/projects";

export async function FeaturedProjects() {
  const projects = await getProjects({ includeDrafts: true });

  return (
    <Section
      id="projects"
      title="Featured Projects"
      description="Production-focused work across AI automation, SaaS platforms, and scalable backend systems."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn key={project.slug} delay={index * 0.05}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
