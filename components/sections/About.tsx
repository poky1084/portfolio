import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { getSiteSettings } from "@/lib/data/site";

export async function About() {
  const site = await getSiteSettings();

  return (
    <Section id="about" title="About Me" alt>
      <FadeIn>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-sm font-medium text-foreground">{site.about.education}</p>
        </div>
      </FadeIn>
    </Section>
  );
}
