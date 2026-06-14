export const dynamic = "force-dynamic";

import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { getProjectBySlug } from "@/lib/data/projects";
import { createPageMetadata } from "@/lib/metadata";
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
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${slug}`,
    image: project.coverImage,
    imageAlt: project.title,
    type: "article",
  });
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

  let content = null;

  if (project.content) {
    content = await compileMDXContent(project.content);
  } else {
    const mdx = await getProjectMDX(slug);
    if (mdx) {
      content = mdx.content;
    }
  }

  return <CaseStudyLayout project={project}>{content}</CaseStudyLayout>;
}
