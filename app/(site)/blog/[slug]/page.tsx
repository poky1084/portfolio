import { compileMDXContent } from "@/lib/mdx";
import { getBlogPostBySlug } from "@/lib/data/blog";
import { getSiteSettings } from "@/lib/data/site";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, site] = await Promise.all([getBlogPostBySlug(slug), getSiteSettings()]);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${site.name}`,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await compileMDXContent(post.content);

  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/blog"
          className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          ← Back to blog
        </Link>
        <header className="mt-8 border-b border-border pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted">{post.excerpt}</p>
          {post.publishedAt && (
            <p className="mt-4 text-sm text-muted">
              {new Date(post.publishedAt).toLocaleDateString()}
            </p>
          )}
        </header>
        <div className="prose mt-10 max-w-none">{content}</div>
      </div>
    </article>
  );
}
