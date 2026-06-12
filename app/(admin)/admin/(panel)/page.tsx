import Link from "next/link";
import { getAdminBlogPosts, getAdminProjects, getAdminSiteSettings } from "@/lib/admin/actions";
import { getSiteSettings } from "@/lib/data/site";
import { getAssistantSettings, type ProjectStatus } from "@/lib/types/cms";

const projectStatusLabels: Record<ProjectStatus, string> = {
  published: "Published",
  "coming-soon": "Coming soon",
  hidden: "Hidden",
};

function countByStatus<T extends { status: ProjectStatus }>(items: T[]) {
  return (["published", "coming-soon", "hidden"] as const).map((status) => ({
    label: projectStatusLabels[status],
    value: items.filter((item) => item.status === status).length,
  }));
}

export default async function AdminDashboardPage() {
  const [projects, posts, adminSettings] = await Promise.all([
    getAdminProjects(),
    getAdminBlogPosts(),
    getAdminSiteSettings(),
  ]);
  const settings = adminSettings ?? (await getSiteSettings());
  const assistant = getAssistantSettings(settings);

  const projectDetails = countByStatus(projects);
  const blogDetails = [
    { label: "Published", value: posts.filter((post) => post.published).length },
    { label: "Draft", value: posts.filter((post) => !post.published).length },
  ];
  const assistantDetails = [
    { label: "FAQs", value: assistant.faqs.length },
    {
      label: "Custom knowledge",
      value: assistant.knowledge.trim() ? "Set" : "Empty",
    },
    {
      label: "Instructions",
      value: assistant.instructions.trim() ? "Set" : "Empty",
    },
  ];
  const settingsDetails = [
    { label: "Site name", value: settings.name || "Not set" },
    { label: "Services", value: settings.services.length },
    { label: "Specialties", value: settings.specialties.length },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
      <p className="mt-2 text-muted">Manage your portfolio content.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card title="Projects" total={projects.length} details={projectDetails} href="/admin/projects" />
        <Card title="Blog posts" total={posts.length} details={blogDetails} href="/admin/blog" />
        <Card title="AI Assistant" details={assistantDetails} href="/admin/assistant" />
        <Card title="Site settings" details={settingsDetails} href="/admin/settings" />
      </div>
    </div>
  );
}

function Card({
  title,
  total,
  details,
  href,
}: {
  title: string;
  total?: number;
  details: { label: string; value: string | number }[];
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-sm"
    >
      <p className="text-sm text-muted">{title}</p>
      {total !== undefined && (
        <p className="mt-2 text-3xl font-semibold text-foreground">{total}</p>
      )}
      <ul className={`space-y-1.5 ${total !== undefined ? "mt-4" : "mt-3"}`}>
        {details.map(({ label, value }) => (
          <li key={label} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-muted">{label}</span>
            <span className="shrink-0 font-medium tabular-nums text-foreground">{value}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-4 text-sm font-medium text-accent">Manage →</p>
    </Link>
  );
}
