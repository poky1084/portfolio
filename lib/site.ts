export const site = {
  name: "Krisztian Nagy Zsolt",
  title: "AI Automation & Full-Stack Developer",
  url: "https://www.krisztiannagy.tech",
  description:
    "Building AI-powered SaaS platforms, automation systems, and scalable APIs for startups and businesses.",
  email: "kristian.992@outlook.com",
  calendlyUrl: "",
  upworkUrl: "https://www.upwork.com/freelancers/~0195594b2a4077e412",
  freelancerUrl: "https://www.freelancer.com/u/zsoltkrisztiann",
  photo: "/profile.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/zsolt-kriszti%C3%A1n-nagy-3175352b9/",
    github: "https://github.com/poky1084",
    stackoverflow: "https://stackoverflow.com/users/7269325/krisztian-nagy-zsolt",
  },
  hero: {
    headline: "Building AI-powered SaaS platforms, automation systems, and scalable APIs.",
    subheadline:
      "I help startups and businesses transform ideas into production-ready software using modern technologies and cloud infrastructure.",
  },
  specialties: [
    "AI Automation",
    "SaaS Platforms",
    "API Integrations",
    "Cloud Infrastructure",
  ],
  about: {
    paragraphs: [
      "Full-Stack Developer focused on AI-powered applications, SaaS platforms, automation systems, and scalable backend architecture.",
      "I help startups and businesses transform ideas into production-ready software using modern technologies and cloud infrastructure.",
    ],
    education:
      "Master's in Computer Engineering (AI & Machine Learning) — Neham College",
  },
  services: [
    {
      title: "AI Automation",
      description: "Custom AI agents and workflow automation for business operations.",
    },
    {
      title: "SaaS Development",
      description: "Scalable SaaS products and MVPs from concept to production.",
    },
    {
      title: "API Development",
      description: "REST APIs and third-party integrations for connected systems.",
    },
    {
      title: "Cloud & Deployment",
      description: "AWS, Docker, CI/CD, and server management for reliable deployments.",
    },
  ],
  techStack: {
    Frontend: ["React", "Next.js", "TypeScript"],
    Backend: ["Node.js", "PHP", "Python"],
    Database: ["PostgreSQL", "MySQL", "Redis"],
    "AI & Cloud": ["OpenAI", "Claude", "AWS", "Docker", "Linux"],
  },
} as const;

export type SiteConfig = typeof site;
