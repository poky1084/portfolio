export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectScreenshotSet = {
  cover: string;
  items: ProjectScreenshot[];
};

export const projectScreenshots: Record<string, ProjectScreenshotSet> = {
  "ai-customer-support": {
    cover: "/projects/ai-customer-support/dashboard.png",
    items: [
      {
        src: "/projects/ai-customer-support/ai_chat.png",
        alt: "AI chat interface for customer support",
        caption: "AI Chat Interface",
      },
      {
        src: "/projects/ai-customer-support/ticket.png",
        alt: "Support ticket management screen",
        caption: "Ticket Management",
      },
      {
        src: "/projects/ai-customer-support/analytics.png",
        alt: "Support analytics and reporting dashboard",
        caption: "Analytics & Reporting",
      },
      {
        src: "/projects/ai-customer-support/team.png",
        alt: "Team and user management screen",
        caption: "Team Management",
      },
      {
        src: "/projects/ai-customer-support/uploadfile_for_ai.png",
        alt: "Knowledge base document upload for AI training",
        caption: "Knowledge Base Upload",
      },
      {
        src: "/projects/ai-customer-support/login.png",
        alt: "Login screen for the support platform",
        caption: "Login Screen",
      },
    ],
  },
};

export function getProjectScreenshots(slug: string): ProjectScreenshotSet | undefined {
  return projectScreenshots[slug];
}
