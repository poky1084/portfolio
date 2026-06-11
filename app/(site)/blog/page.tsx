import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { getBlogPosts } from "@/lib/data/blog";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Articles on AI, SaaS development, and full-stack engineering.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <Section title="Blog" description="Insights on AI, SaaS, and full-stack development.">
      {posts.length === 0 ? (
        <p className="text-muted">No blog posts yet. Check back soon.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post, index) => (
            <FadeIn key={post.slug} delay={index * 0.05}>
              <article className="rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-sm">
                <h2 className="text-xl font-semibold text-foreground">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                {post.publishedAt && (
                  <p className="mt-4 text-xs text-muted">
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </p>
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      )}
    </Section>
  );
}
