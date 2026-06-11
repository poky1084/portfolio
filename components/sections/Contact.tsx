import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SocialIcon, type SocialIconName } from "@/components/ui/SocialIcon";
import { getSiteSettings } from "@/lib/data/site";

export async function Contact() {
  const site = await getSiteSettings();

  const socialLinks: { label: string; href: string; icon: SocialIconName }[] = [
    { label: "LinkedIn", href: site.social.linkedin, icon: "linkedin" },
    { label: "GitHub", href: site.social.github, icon: "github" },
    { label: "Stack Overflow", href: site.social.stackoverflow, icon: "stackoverflow" },
  ];

  const platformLinks = [
    { label: "Upwork", href: site.upworkUrl, icon: "upwork" as SocialIconName },
    { label: "Freelancer", href: site.freelancerUrl, icon: "freelancer" as SocialIconName },
  ].filter((link) => link.href);

  return (
    <Section id="contact" title="Let's Build Something Great">
      <FadeIn>
        <div className="max-w-2xl">
          <p className="text-lg text-muted">
            Ready to discuss your next AI or SaaS project? Reach out through any of the
            channels below.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {site.email && (
              <Button href={`mailto:${site.email}`} external icon={<SocialIcon name="email" />}>
                Email
              </Button>
            )}
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                variant="secondary"
                external
                icon={<SocialIcon name={link.icon} />}
              >
                {link.label}
              </Button>
            ))}
            {platformLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                variant="secondary"
                external
                icon={<SocialIcon name={link.icon} />}
              >
                {link.label}
              </Button>
            ))}
            {site.calendlyUrl ? (
              <Button href={site.calendlyUrl} external icon={<SocialIcon name="calendar" />}>
                Book a Call
              </Button>
            ) : (
              <Button
                href={site.social.linkedin}
                variant="ghost"
                external
                icon={<SocialIcon name="linkedin" />}
              >
                Connect on LinkedIn
              </Button>
            )}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
