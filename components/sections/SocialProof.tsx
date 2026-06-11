import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { getSiteSettings } from "@/lib/data/site";

export async function SocialProof() {
  const site = await getSiteSettings();

  return (
    <Section alt>
      <FadeIn>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Specialized In
            </h2>
            <p className="mt-4 text-lg text-muted">
              Focused expertise across AI, SaaS, and cloud-native development.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {site.specialties.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-white px-4 py-3 text-sm font-medium text-foreground"
              >
                <span className="text-accent" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  );
}
