"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { ProjectGalleryManager } from "@/components/admin/ProjectGalleryManager";
import { deleteProject, saveProject } from "@/lib/admin/actions";
import type { DbProject, DbProjectScreenshot, ProjectStatus } from "@/lib/types/cms";
import { slugify } from "@/lib/utils/slug";

type ProjectFormProps = {
  project?: DbProject;
  screenshots?: DbProjectScreenshot[];
};

export function ProjectForm({ project, screenshots = [] }: ProjectFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    slug: project?.slug ?? "",
    title: project?.title ?? "",
    summary: project?.summary ?? "",
    content: project?.content ?? "",
    technologies: project?.technologies?.join(", ") ?? "",
    status: (project?.status ?? "coming-soon") as ProjectStatus,
    live_url: project?.live_url ?? "",
    video_url: project?.video_url ?? "",
    git_url: project?.git_url ?? "",
    cover_image_url: project?.cover_image_url ?? "",
    sort_order: project?.sort_order ?? 0,
  });

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const result = await saveProject({
      id: project?.id,
      slug: form.slug,
      title: form.title,
      summary: form.summary,
      content: form.content,
      technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean),
      status: form.status,
      live_url: form.live_url,
      video_url: form.video_url,
      git_url: form.git_url,
      cover_image_url: form.cover_image_url,
      sort_order: Number(form.sort_order),
    });

    setSaving(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.id && !project?.id) {
      router.push(`/admin/projects/${result.id}`);
      router.refresh();
      return;
    }

    router.refresh();
  }

  async function handleDelete() {
    if (!project?.id || !confirm("Delete this project?")) return;
    await deleteProject(project.id);
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v, slug: form.slug || slugify(v) })} />
        <Field label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} />
      </div>
      <Field label="Summary" value={form.summary} onChange={(v) => setForm({ ...form, summary: v })} multiline />
      <div>
        <label className="mb-1 block text-sm font-medium">Case study content (MDX)</label>
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows={16}
          className="w-full rounded-lg border border-border px-3 py-2 font-mono text-sm outline-none focus:border-accent"
        />
      </div>
      <Field
        label="Technologies (comma-separated)"
        value={form.technologies}
        onChange={(v) => setForm({ ...form, technologies: v })}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })}
            className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
          >
            <option value="published">Published</option>
            <option value="coming-soon">Coming Soon</option>
            <option value="hidden">Hidden</option>
          </select>
        </div>
        <Field label="Sort order" value={String(form.sort_order)} onChange={(v) => setForm({ ...form, sort_order: Number(v) || 0 })} />
        <Field label="Live URL" value={form.live_url} onChange={(v) => setForm({ ...form, live_url: v })} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Video URL" value={form.video_url} onChange={(v) => setForm({ ...form, video_url: v })} />
        <Field label="Git URL" value={form.git_url} onChange={(v) => setForm({ ...form, git_url: v })} />
      </div>
      <div className="space-y-6 rounded-xl border border-border bg-surface/30 p-4">
        <div>
          <h2 className="text-base font-medium text-foreground">Images</h2>
          <p className="mt-1 text-sm text-muted">
            The cover appears on project cards and at the top of the case study. Gallery images appear
            in the case study content.
          </p>
        </div>
        <ImageUpload
          label="Cover image"
          value={form.cover_image_url}
          onChange={(url) => setForm({ ...form, cover_image_url: url })}
          folder="projects"
        />
        {project?.id ? (
          <ProjectGalleryManager
            projectId={project.id}
            screenshots={screenshots}
            coverImageUrl={form.cover_image_url}
            onCoverChange={(url) => setForm({ ...form, cover_image_url: url })}
          />
        ) : (
          <p className="text-sm text-muted">
            Save the project first, then return here to manage gallery images.
          </p>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save project"}
        </button>
        {project?.id && (
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-lg border border-red-200 px-5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        )}
        <Link
          href="/admin/projects"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
        >
          Back
        </Link>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-foreground">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
        />
      )}
    </div>
  );
}
