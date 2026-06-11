import { BlogForm } from "@/components/admin/BlogForm";

export default function NewBlogPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">New blog post</h1>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <BlogForm />
      </div>
    </div>
  );
}
