import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/mdx-components";

const projectsDirectory = path.join(process.cwd(), "content/projects");

const mdxCompileOptions = {
  parseFrontmatter: false,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
  },
};

export async function compileMDXContent(source: string) {
  const { content: mdxContent } = await compileMDX({
    source,
    options: mdxCompileOptions,
    components: mdxComponents,
  });

  return mdxContent;
}

export function getProjectMarkdownSource(slug: string): string | null {
  const fullPath = path.join(projectsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const source = fs.readFileSync(fullPath, "utf8");
  const { content } = matter(source);
  return content;
}

export async function getProjectMDX(slug: string) {
  const fullPath = path.join(projectsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const source = fs.readFileSync(fullPath, "utf8");
  const { content, data } = matter(source);

  const { content: mdxContent } = await compileMDX({
    source: content,
    options: mdxCompileOptions,
    components: mdxComponents,
  });

  return {
    frontmatter: data as Record<string, unknown>,
    content: mdxContent,
  };
}
