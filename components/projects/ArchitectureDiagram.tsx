export function ArchitectureDiagram() {
  const nodes = [
    { label: "Web Client", sub: "Next.js" },
    { label: "API Layer", sub: "Node.js" },
    { label: "Data Store", sub: "PostgreSQL + Redis" },
    { label: "AI Service", sub: "OpenAI API" },
  ];

  return (
    <div className="my-8 overflow-x-auto rounded-xl border border-border bg-surface p-6">
      <div className="flex min-w-[640px] items-center justify-between gap-3">
        {nodes.map((node, index) => (
          <div key={node.label} className="flex flex-1 items-center gap-3">
            <div className="flex-1 rounded-lg border border-border bg-white px-4 py-3 text-center shadow-sm">
              <p className="text-sm font-medium text-foreground">{node.label}</p>
              <p className="mt-1 text-xs text-muted">{node.sub}</p>
            </div>
            {index < nodes.length - 1 && (
              <span className="text-muted" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
