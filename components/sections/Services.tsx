import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { getSiteSettings } from "@/lib/data/site";

export async function Services() {
  const site = await getSiteSettings();

  return (
    <Section
      id="services"
      title="Services"
      description="End-to-end development services for businesses building with AI and modern cloud infrastructure."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {site.services.map((service, index) => (
          <FadeIn key={service.title} delay={index * 0.05}>
            <div className="rounded-xl border border-border bg-white p-6">
              <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
