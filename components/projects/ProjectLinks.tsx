import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { Project } from "@/lib/types/cms";

type ProjectLinksProps = {
  links: Project["links"];
  caseStudyHref?: string;
};

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M8 5.14v13.72L19 12 8 5.14z" />
    </svg>
  );
}

export function ProjectLinks({ links, caseStudyHref }: ProjectLinksProps) {
  const hasLinks = links.live || links.video || links.git || caseStudyHref;
  if (!hasLinks) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {caseStudyHref && <Button href={caseStudyHref}>View Case Study</Button>}
      {links.video && (
        <Button href={links.video} variant="outline" external icon={<PlayIcon />}>
          Video Demo
        </Button>
      )}
      {links.git && (
        <Button href={links.git} variant="outline" external icon={<SocialIcon name="github" />}>
          View Code
        </Button>
      )}
      {links.live && (
        <Button href={links.live} variant="secondary" external>
          Live Demo
        </Button>
      )}
    </div>
  );
}
