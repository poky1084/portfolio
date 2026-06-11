export default function ProjectLoading() {
  return (
    <article className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl animate-pulse px-6">
        <div className="h-4 w-32 rounded bg-surface" />
        <div className="mt-8 space-y-4 border-b border-border pb-8">
          <div className="h-10 w-3/4 rounded bg-surface" />
          <div className="h-5 w-full rounded bg-surface" />
          <div className="h-5 w-2/3 rounded bg-surface" />
        </div>
        <div className="mt-10 aspect-video rounded-xl bg-surface" />
        <div className="mt-10 space-y-3">
          <div className="h-4 w-full rounded bg-surface" />
          <div className="h-4 w-full rounded bg-surface" />
          <div className="h-4 w-5/6 rounded bg-surface" />
        </div>
      </div>
    </article>
  );
}
