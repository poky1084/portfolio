import Link from "next/link";
import { getAdminProjects } from "@/lib/admin/actions";

export default async function AdminProjectsPage() {
  const projects = await getAdminProjects();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Projects</h1>
          <p className="mt-2 text-muted">Manage case studies and featured projects.</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
        >
          New project
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Slug</th>
              <th className="px-4 py-3 font-medium">Sort order</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">{project.title}</td>
                <td className="px-4 py-3 capitalize">{project.status.replace("-", " ")}</td>
                <td className="px-4 py-3 text-muted">{project.slug}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{project.sort_order}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/projects/${project.id}`} className="text-accent hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projects.length === 0 && (
          <p className="px-4 py-8 text-center text-muted">No projects yet.</p>
        )}
      </div>
    </div>
  );
}
