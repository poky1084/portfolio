export type ProjectStatus = "published" | "coming-soon" | "hidden";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  status: ProjectStatus;
  links: {
    live?: string;
    caseStudy?: string;
    video?: string;
    git?: string;
  };
};

export const projects: Project[] = [];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.status === "published");
}
