import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { BlogPost, DbBlogPost } from "@/lib/types/cms";

function mapBlogPost(row: DbBlogPost): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image_url ?? undefined,
    publishedAt: row.published_at ?? undefined,
  };
}

export async function getBlogPosts(options?: { includeDrafts?: boolean }): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("blog_posts")
      .select("*")
      .order("published_at", { ascending: false, nullsFirst: false });

    if (!options?.includeDrafts) {
      query = query.eq("published", true);
    }

    const { data, error } = await query;

    if (error || !data) {
      return [];
    }

    return (data as DbBlogPost[]).map(mapBlogPost);
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = await createClient();
    let query = supabase.from("blog_posts").select("*").eq("slug", slug);

    if (!options?.includeDrafts) {
      query = query.eq("published", true);
    }

    const { data, error } = await query.single();

    if (error || !data) {
      return null;
    }

    return mapBlogPost(data as DbBlogPost);
  } catch {
    return null;
  }
}
