export type AssistantFaq = {
  question: string;
  answer: string;
};

export type AssistantSettings = {
  knowledge: string;
  instructions: string;
  greeting: string;
  faqs: AssistantFaq[];
};

export type SiteSettingsData = {
  name: string;
  title: string;
  description: string;
  email: string;
  calendlyUrl: string;
  upworkUrl: string;
  freelancerUrl: string;
  photo: string;
  social: {
    linkedin: string;
    github: string;
    stackoverflow: string;
  };
  hero: {
    headline: string;
    subheadline: string;
  };
  specialties: string[];
  about: {
    paragraphs: string[];
    education: string;
  };
  services: { title: string; description: string }[];
  techStack: Record<string, string[]>;
  assistant?: AssistantSettings;
};

export const defaultAssistantSettings: AssistantSettings = {
  knowledge: "",
  instructions: "",
  greeting: "",
  faqs: [],
};

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

export function getAssistantSettings(site: SiteSettingsData): AssistantSettings {
  return {
    knowledge: asString(site.assistant?.knowledge, defaultAssistantSettings.knowledge),
    instructions: asString(site.assistant?.instructions, defaultAssistantSettings.instructions),
    greeting: asString(site.assistant?.greeting, defaultAssistantSettings.greeting),
    faqs: site.assistant?.faqs ?? defaultAssistantSettings.faqs,
  };
}

export type ProjectStatus = "published" | "coming-soon" | "hidden";

export function isPublicProjectStatus(status: ProjectStatus): boolean {
  return status === "published" || status === "coming-soon";
}

export type DbProject = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  technologies: string[];
  status: ProjectStatus;
  live_url: string | null;
  video_url: string | null;
  git_url: string | null;
  cover_image_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type DbProjectScreenshot = {
  id: string;
  project_id: string;
  src: string;
  alt: string;
  caption: string;
  sort_order: number;
};

export type DbBlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  technologies: string[];
  status: ProjectStatus;
  links: {
    live?: string;
    caseStudy?: string;
    video?: string;
    git?: string;
  };
  coverImage?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt?: string;
};
