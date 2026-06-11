export const dynamic = "force-dynamic";

import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { getProjectBySlug } from "@/lib/data/projects";
import { getSiteSettings } from "@/lib/data/site";
import { compileMDXContent, getProjectMDX } from "@/lib/mdx";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { getProjects } = await import("@/lib/data/projects");
  const projects = await getProjects();
  return projects
    .filter((p) => p.status === "published")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [project, site] = await Promise.all([getProjectBySlug(slug), getSiteSettings()]);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  if (project.status === "coming-soon") {
    redirect("/#projects");
  }

  let content;

  if (project.content) {
    content = await compileMDXContent(project.content);
  } else {
    const mdx = await getProjectMDX(slug);
    if (!mdx) {
      notFound();
    }
    content = mdx.content;
  }

  return <CaseStudyLayout project={project}>{content}</CaseStudyLayout>;
}
