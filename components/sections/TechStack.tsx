import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { getSiteSettings } from "@/lib/data/site";

export async function TechStack() {
  const site = await getSiteSettings();
  const categories = Object.entries(site.techStack);

  return (
    <Section id="stack" title="Tech Stack" alt>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(([category, items], index) => (
          <FadeIn key={category} delay={index * 0.05}>
            <div className="rounded-xl border border-border bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                {category}
              </h3>
              <ul className="mt-4 space-y-2">
                {items.map((item) => (
                  <li key={item} className="text-sm font-medium text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
