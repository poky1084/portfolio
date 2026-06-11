import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { getProjectMDX } from "@/lib/mdx";
import { getProjectBySlug } from "@/lib/projects";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return [{ slug: "ai-customer-support" }];
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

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
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  if (project.status === "coming-soon") {
    redirect("/#projects");
  }

  const mdx = await getProjectMDX(slug);

  if (!mdx) {
    notFound();
  }

  return <CaseStudyLayout project={project}>{mdx.content}</CaseStudyLayout>;
}
