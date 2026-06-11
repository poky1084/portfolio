import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { site } from "@/lib/site";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Hero() {
  return (
    <section className="border-b border-border bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <FadeIn>
          <p className="text-sm font-medium text-accent">{site.title}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {site.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{site.hero.headline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/#projects">View Projects</Button>
            {site.calendlyUrl ? (
              <Button href={site.calendlyUrl} variant="secondary" external>
                Schedule a Call
              </Button>
            ) : (
              <Button href="/#contact" variant="secondary">
                Get in Touch
              </Button>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="flex justify-center md:justify-end">
          <div
            className="flex h-48 w-48 items-center justify-center rounded-2xl border border-border bg-surface text-4xl font-semibold text-accent md:h-56 md:w-56"
            aria-label={`${site.name} avatar`}
          >
            {getInitials(site.name)}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
