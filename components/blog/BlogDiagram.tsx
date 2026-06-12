type DiagramNode = {
  label: string;
  sub?: string;
};

type BlogDiagramProps = {
  variant: "support-platform" | "ai-pipeline" | "escalation-flow" | "portfolio-assistant";
  caption?: string;
};

const diagrams: Record<BlogDiagramProps["variant"], DiagramNode[]> = {
  "support-platform": [
    { label: "Customer", sub: "Web chat" },
    { label: "Frontend", sub: "Next.js" },
    { label: "API", sub: "Node.js" },
    { label: "Data", sub: "PostgreSQL + Redis" },
    { label: "AI", sub: "OpenAI API" },
  ],
  "portfolio-assistant": [
    { label: "Visitor", sub: "Chat widget" },
    { label: "API Route", sub: "/api/chat" },
    { label: "Context Builder", sub: "Supabase CMS" },
    { label: "AI", sub: "OpenAI API" },
  ],
  "ai-pipeline": [
    { label: "Load history", sub: "PostgreSQL" },
    { label: "Retrieve chunks", sub: "Knowledge base" },
    { label: "Build prompt", sub: "Policies + context" },
    { label: "Call OpenAI", sub: "Chat completion" },
    { label: "Save reply", sub: "PostgreSQL" },
    { label: "Check escalation", sub: "Rules + signals" },
    { label: "Return response", sub: "Customer chat" },
  ],
  "escalation-flow": [
    { label: "Customer message", sub: "Chat UI" },
    { label: "AI attempt", sub: "Grounded reply" },
    { label: "Escalation?", sub: "Rules / request" },
    { label: "Ticket + summary", sub: "PostgreSQL" },
    { label: "Agent inbox", sub: "Real-time handoff" },
  ],
};

function HorizontalFlow({ nodes }: { nodes: DiagramNode[] }) {
  return (
    <div className="flex min-w-[640px] items-center justify-between gap-3">
      {nodes.map((node, index) => (
        <div key={`${node.label}-${index}`} className="flex flex-1 items-center gap-3">
          <div className="flex-1 rounded-lg border border-border bg-white px-4 py-3 text-center shadow-sm">
            <p className="text-sm font-medium text-foreground">{node.label}</p>
            {node.sub && <p className="mt-1 text-xs text-muted">{node.sub}</p>}
          </div>
          {index < nodes.length - 1 && (
            <span className="text-muted" aria-hidden="true">
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function VerticalFlow({ nodes }: { nodes: DiagramNode[] }) {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-0">
      {nodes.map((node, index) => (
        <div key={`${node.label}-${index}`} className="flex flex-col items-center">
          <div className="w-full rounded-lg border border-border bg-white px-4 py-3 text-center shadow-sm">
            <p className="text-sm font-medium text-foreground">
              <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
                {index + 1}
              </span>
              {node.label}
            </p>
            {node.sub && <p className="mt-1 text-xs text-muted">{node.sub}</p>}
          </div>
          {index < nodes.length - 1 && (
            <span className="my-1 text-muted" aria-hidden="true">
              ↓
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function BlogDiagram({ variant, caption }: BlogDiagramProps) {
  const nodes = diagrams[variant];
  const isVertical = variant === "ai-pipeline";

  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-xl border border-border bg-surface p-6">
        {isVertical ? <VerticalFlow nodes={nodes} /> : <HorizontalFlow nodes={nodes} />}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}
