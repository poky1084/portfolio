import { ProjectForm } from "@/components/admin/ProjectForm";
import { getAdminProject } from "@/lib/admin/actions";
import { notFound } from "next/navigation";
import type { DbProject } from "@/lib/types/cms";

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const { project, screenshots } = await getAdminProject(id);

  if (!project) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Edit project</h1>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <ProjectForm project={project as DbProject} screenshots={screenshots} />
      </div>
    </div>
  );
}
