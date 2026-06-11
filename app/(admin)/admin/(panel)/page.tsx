import Link from "next/link";
import { getAdminBlogPosts, getAdminProjects } from "@/lib/admin/actions";

export default async function AdminDashboardPage() {
  const [projects, posts] = await Promise.all([getAdminProjects(), getAdminBlogPosts()]);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      <p className="mt-2 text-muted">Manage your portfolio content.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card title="Projects" count={projects.length} href="/admin/projects" />
        <Card title="Blog posts" count={posts.length} href="/admin/blog" />
        <Card title="AI Assistant" count={null} href="/admin/assistant" />
        <Card title="Site settings" count={null} href="/admin/settings" />
      </div>
    </div>
  );
}

function Card({ title, count, href }: { title: string; count: number | null; href: string }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-sm"
    >
      <p className="text-sm text-muted">{title}</p>
      {count !== null && <p className="mt-2 text-3xl font-semibold text-foreground">{count}</p>}
      <p className="mt-4 text-sm font-medium text-accent">Manage →</p>
    </Link>
  );
}
