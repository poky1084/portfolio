import { getProjectMDX } from "@/lib/mdx";
import { projectScreenshots } from "@/lib/project-screenshots";
import { projects as staticProjects } from "@/lib/projects";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  isPublicProjectStatus,
  type DbProject,
  type DbProjectScreenshot,
  type Project,
} from "@/lib/types/cms";
import { slugify } from "@/lib/utils/slug";

function resolveProjectSlug(row: DbProject): string {
  const fromDb = slugify(row.slug);
  if (fromDb) {
    return fromDb;
  }

  const staticMatch = staticProjects.find(
    (project) => slugify(project.title) === slugify(row.title),
  );
  if (staticMatch) {
    return staticMatch.slug;
  }

  return slugify(row.title);
}

function mapDbProject(
  row: DbProject,
  screenshots: DbProjectScreenshot[] = [],
): Project {
  const slug = resolveProjectSlug(row);

  return {
    slug,
    title: row.title,
    summary: row.summary,
    content: row.content,
    technologies: row.technologies,
    status: row.status,
    links: {
      live: row.live_url ?? undefined,
      video: row.video_url ?? undefined,
      git: row.git_url ?? undefined,
      caseStudy: row.status === "published" ? `/projects/${slug}` : undefined,
    },
    coverImage: row.cover_image_url ?? undefined,
    screenshots: screenshots.map((s) => ({
      src: s.src,
      alt: s.alt,
      caption: s.caption,
    })),
  };
}

function mapStaticProject(project: (typeof staticProjects)[number]): Project {
  const shots = projectScreenshots[project.slug];
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    content: "",
    technologies: project.technologies,
    status: project.status,
    links: project.links,
    coverImage: shots?.cover,
    screenshots: shots?.items,
  };
}

export async function getProjects(options?: { includeDrafts?: boolean }): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return staticProjects
      .filter((project) => options?.includeDrafts || isPublicProjectStatus(project.status))
      .map(mapStaticProject);
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (!options?.includeDrafts) {
      query = query.in("status", ["published", "coming-soon"]);
    }

    const { data: projects, error } = await query;

    if (error || !projects) {
      return staticProjects
        .filter((project) => options?.includeDrafts || isPublicProjectStatus(project.status))
        .map(mapStaticProject);
    }

    const { data: screenshots } = await supabase
      .from("project_screenshots")
      .select("*")
      .order("sort_order", { ascending: true });

    return (projects as DbProject[]).map((project) =>
      mapDbProject(
        project,
        (screenshots as DbProjectScreenshot[] | null)?.filter(
          (s) => s.project_id === project.id,
        ) ?? [],
      ),
    ).concat(
      staticProjects
        .filter((project) => {
          const dbProjects = projects as DbProject[];
          return !dbProjects.some((p) => {
            const dbSlug = resolveProjectSlug(p);
            return dbSlug === project.slug || slugify(p.title) === slugify(project.title);
          });
        })
        .filter((project) => options?.includeDrafts || isPublicProjectStatus(project.status))
        .map(mapStaticProject),
    );
  } catch {
    return staticProjects
      .filter((project) => options?.includeDrafts || isPublicProjectStatus(project.status))
      .map(mapStaticProject);
  }
}

export async function getProjectBySlug(
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<Project | null> {
  if (!isSupabaseConfigured()) {
    const project = staticProjects.find((p) => p.slug === slug);
    if (!project) return null;
    if (!options?.includeDrafts && !isPublicProjectStatus(project.status)) return null;
    const mapped = mapStaticProject(project);
    const mdx = await getProjectMDX(slug);
    if (mdx) {
      mapped.content = ""; // MDX handled separately for static
    }
    return mapped;
  }

  try {
    const supabase = await createClient();
    let query = supabase.from("projects").select("*").eq("slug", slug);

    if (!options?.includeDrafts) {
      query = query.in("status", ["published", "coming-soon"]);
    }

    let { data: project, error } = await query.single();

    // Also match by normalized slug if direct lookup fails (legacy empty slug rows)
    if (error || !project) {
      const { data: allProjects } = await supabase.from("projects").select("*");
      project =
        (allProjects as DbProject[] | null)?.find(
          (item) => resolveProjectSlug(item) === slug,
        ) ?? null;

      if (project && !options?.includeDrafts && !isPublicProjectStatus(project.status)) {
        project = null;
      }

      error = project ? null : error;
    }

    if (error || !project) {
      const fallback = staticProjects.find((p) => p.slug === slug);
      if (!fallback) return null;
      if (!options?.includeDrafts && !isPublicProjectStatus(fallback.status)) return null;
      return mapStaticProject(fallback);
    }

    const { data: screenshots } = await supabase
      .from("project_screenshots")
      .select("*")
      .eq("project_id", project.id)
      .order("sort_order", { ascending: true });

    return mapDbProject(project as DbProject, (screenshots as DbProjectScreenshot[]) ?? []);
  } catch {
    const fallback = staticProjects.find((p) => p.slug === slug);
    if (!fallback) return null;
    if (!options?.includeDrafts && !isPublicProjectStatus(fallback.status)) return null;
    return mapStaticProject(fallback);
  }
}

export async function getProjectContent(slug: string): Promise<string | null> {
  const project = await getProjectBySlug(slug, { includeDrafts: true });

  if (project?.content) {
    return project.content;
  }

  const mdx = await getProjectMDX(slug);
  return mdx ? null : null; // caller uses MDX compile for static
}

export function getProjectScreenshotsFromProject(project: Project) {
  if (!project.screenshots?.length) {
    return undefined;
  }

  return {
    cover: project.coverImage ?? project.screenshots[0]?.src ?? "",
    items: project.screenshots,
  };
}
