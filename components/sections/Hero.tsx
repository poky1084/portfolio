import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { site } from "@/lib/site";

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
            <Button href="#projects">View Projects</Button>
            {site.calendlyUrl ? (
              <Button href={site.calendlyUrl} variant="secondary" external>
                Schedule a Call
              </Button>
            ) : (
              <Button href="#contact" variant="secondary">
                Get in Touch
              </Button>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="flex justify-center md:justify-end">
          <Image
            src={site.photo}
            alt={site.name}
            width={224}
            height={224}
            className="h-48 w-48 rounded-2xl border border-border object-cover md:h-56 md:w-56"
            priority
          />
        </FadeIn>
      </div>
    </section>
  );
}
