export type ProjectStatus = "published" | "coming-soon";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  status: ProjectStatus;
  links: {
    live?: string;
    caseStudy?: string;
    video?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "ai-customer-support",
    title: "AI Customer Support Platform",
    summary:
      "AI-powered support solution that automates customer interactions using company knowledge bases, with escalation to human agents when needed.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "OpenAI"],
    status: "published",
    links: {
      caseStudy: "/projects/ai-customer-support",
    },
  },
  {
    slug: "ai-outreach-platform",
    title: "AI Outreach Platform",
    summary:
      "Automated outreach system with AI-generated messaging and campaign management for sales teams.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "OpenAI"],
    status: "coming-soon",
    links: {},
  },
  {
    slug: "whatsapp-ai-assistant",
    title: "WhatsApp AI Assistant",
    summary:
      "Conversational AI assistant integrated with WhatsApp for customer engagement and support automation.",
    technologies: ["Node.js", "Redis", "OpenAI", "WhatsApp API"],
    status: "coming-soon",
    links: {},
  },
  {
    slug: "tournament-platform",
    title: "Tournament Platform",
    summary:
      "Full-featured tournament management platform with brackets, scheduling, and real-time updates.",
    technologies: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    status: "coming-soon",
    links: {},
  },
  {
    slug: "compliance-dashboard",
    title: "Compliance Dashboard",
    summary:
      "Enterprise dashboard for tracking compliance requirements, audits, and regulatory reporting.",
    technologies: ["Next.js", "Python", "PostgreSQL", "AWS"],
    status: "coming-soon",
    links: {},
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.status === "published");
}
