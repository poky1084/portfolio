import { BlogForm } from "@/components/admin/BlogForm";
import { getAdminBlogPost } from "@/lib/admin/actions";
import { notFound } from "next/navigation";
import type { DbBlogPost } from "@/lib/types/cms";

type EditBlogPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = await params;
  const post = await getAdminBlogPost(id);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Edit blog post</h1>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <BlogForm post={post as DbBlogPost} />
      </div>
    </div>
  );
}
