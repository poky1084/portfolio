import { BlogDiagram } from "@/components/blog/BlogDiagram";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectScreenshots } from "@/components/projects/ProjectScreenshots";
import { type MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  ArchitectureDiagram,
  BlogDiagram,
  ProjectScreenshots,
  h2: (props) => <h2 {...props} />,
  h3: (props) => <h3 {...props} />,
  p: (props) => <p {...props} />,
  ul: (props) => <ul {...props} />,
  li: (props) => <li {...props} />,
  strong: (props) => <strong {...props} />,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
