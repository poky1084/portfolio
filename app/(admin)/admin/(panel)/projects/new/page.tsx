import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">New project</h1>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <ProjectForm />
      </div>
    </div>
  );
}
