"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSiteSettings } from "@/lib/data/site";
import { createClient } from "@/lib/supabase/server";
import type { AssistantSettings, ProjectStatus, SiteSettingsData } from "@/lib/types/cms";
import { normalizeSlug } from "@/lib/utils/slug";

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/admin/login");
  }

  return { supabase, user };
}

export async function signIn(
  _prevState: { error?: string } | null,
  formData: FormData,
) {
  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: error.message };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveSiteSettings(data: SiteSettingsData) {
  const { supabase } = await requireAuth();

  const { error } = await supabase
    .from("site_settings")
    .upsert({ id: 1, data });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  return { success: true };
}

export async function saveAssistantSettings(assistant: AssistantSettings) {
  const { supabase } = await requireAuth();
  const current = (await getAdminSiteSettings()) ?? (await getSiteSettings());

  const sanitized: AssistantSettings = {
    knowledge: assistant.knowledge.trim(),
    instructions: assistant.instructions.trim(),
    greeting: assistant.greeting.trim(),
    faqs: assistant.faqs
      .map((faq) => ({
        question: faq.question.trim(),
        answer: faq.answer.trim(),
      }))
      .filter((faq) => faq.question && faq.answer),
  };

  const data: SiteSettingsData = { ...current, assistant: sanitized };

  const { error } = await supabase.from("site_settings").upsert({ id: 1, data });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/assistant");
  return { success: true };
}

export async function getAssistantPromptPreview() {
  await requireAuth();
  const { buildAssistantSystemPrompt } = await import("@/lib/assistant-context");
  return buildAssistantSystemPrompt();
}

type ProjectInput = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  technologies: string[];
  status: ProjectStatus;
  live_url?: string;
  video_url?: string;
  git_url?: string;
  cover_image_url?: string;
  sort_order: number;
};

export async function saveProject(input: ProjectInput) {
  const { supabase } = await requireAuth();

  const slug = normalizeSlug(input.slug, input.title);

  if (!slug) {
    return { error: "Project slug is required." };
  }

  const payload = {
    slug,
    title: input.title,
    summary: input.summary,
    content: input.content,
    technologies: input.technologies,
    status: input.status,
    live_url: input.live_url || null,
    video_url: input.video_url || null,
    git_url: input.git_url || null,
    cover_image_url: input.cover_image_url || null,
    sort_order: input.sort_order,
  };

  if (input.id) {
    const { error } = await supabase.from("projects").update(payload).eq("id", input.id);
    if (error) return { error: error.message };
    revalidateProjectPaths(input.id, slug);
    return { success: true, id: input.id };
  }

  const { data, error } = await supabase.from("projects").insert(payload).select("id").single();
  if (error) return { error: error.message };

  revalidateProjectPaths(data.id, slug);
  return { success: true, id: data.id };
}

function revalidateProjectPaths(projectId: string, slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects/[slug]", "page");
  if (slug) {
    revalidatePath(`/projects/${slug}`);
  }
  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${projectId}`);
}

export async function updateProjectCover(projectId: string, coverImageUrl: string) {
  const { supabase } = await requireAuth();

  const { error } = await supabase
    .from("projects")
    .update({ cover_image_url: coverImageUrl || null })
    .eq("id", projectId);

  if (error) return { error: error.message };

  revalidateProjectPaths(projectId);
  return { success: true };
}

export async function deleteProject(id: string) {
  const { supabase } = await requireAuth();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/");
  return { success: true };
}

type BlogInput = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url?: string;
  published: boolean;
};

export async function saveBlogPost(input: BlogInput) {
  const { supabase } = await requireAuth();

  const slug = normalizeSlug(input.slug, input.title);

  if (!slug) {
    return { error: "Blog slug is required." };
  }

  const payload = {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    cover_image_url: input.cover_image_url || null,
    published: input.published,
    published_at: input.published ? new Date().toISOString() : null,
  };

  if (input.id) {
    const { error } = await supabase.from("blog_posts").update(payload).eq("id", input.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("blog_posts").insert(payload);
    if (error) return { error: error.message };
  }

  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  return { success: true };
}

export async function deleteBlogPost(id: string) {
  const { supabase } = await requireAuth();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/blog");
  return { success: true };
}

type ScreenshotInput = {
  id?: string;
  project_id: string;
  src: string;
  alt: string;
  caption: string;
  sort_order: number;
};

export async function saveScreenshot(input: ScreenshotInput) {
  const { supabase } = await requireAuth();

  if (input.id) {
    const { error } = await supabase
      .from("project_screenshots")
      .update({
        src: input.src,
        alt: input.alt,
        caption: input.caption,
        sort_order: input.sort_order,
      })
      .eq("id", input.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("project_screenshots").insert({
      project_id: input.project_id,
      src: input.src,
      alt: input.alt,
      caption: input.caption,
      sort_order: input.sort_order,
    });
    if (error) return { error: error.message };
  }

  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${input.project_id}`);
  return { success: true };
}

export async function deleteScreenshot(id: string, projectId: string) {
  const { supabase } = await requireAuth();
  const { error } = await supabase.from("project_screenshots").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${projectId}`);
  return { success: true };
}

export async function getAdminProjects() {
  const { supabase } = await requireAuth();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return [];
  return data;
}

export async function getAdminBlogPosts() {
  const { supabase } = await requireAuth();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data;
}

export async function getAdminProject(id: string) {
  const { supabase } = await requireAuth();
  const { data: project } = await supabase.from("projects").select("*").eq("id", id).single();
  const { data: screenshots } = await supabase
    .from("project_screenshots")
    .select("*")
    .eq("project_id", id)
    .order("sort_order", { ascending: true });
  return { project, screenshots: screenshots ?? [] };
}

export async function getAdminBlogPost(id: string) {
  const { supabase } = await requireAuth();
  const { data } = await supabase.from("blog_posts").select("*").eq("id", id).single();
  return data;
}

export async function getAdminSiteSettings() {
  const { supabase } = await requireAuth();
  const { data } = await supabase.from("site_settings").select("data").eq("id", 1).single();
  return (data?.data ?? null) as SiteSettingsData | null;
}
