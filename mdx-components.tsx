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
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[480px] border-collapse text-sm" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-surface" {...props} />,
  tbody: (props) => <tbody {...props} />,
  tr: (props) => <tr className="border-b border-border last:border-b-0" {...props} />,
  th: (props) => (
    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground" {...props} />
  ),
  td: (props) => <td className="px-4 py-3 text-sm text-muted" {...props} />,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
