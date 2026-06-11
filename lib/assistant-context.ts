import { getProjects } from "@/lib/data/projects";
import { getSiteSettings } from "@/lib/data/site";

export async function buildAssistantSystemPrompt(): Promise<string> {
  const site = await getSiteSettings();
  const projects = await getProjects();

  const projectList = projects
    .map((project) => {
      const status = project.status === "published" ? "published" : "coming soon";
      const caseStudy =
        project.status === "published" ? ` Case study: /projects/${project.slug}` : "";
      const git = project.links.git ? ` Git: ${project.links.git}` : "";
      return `- ${project.title} (${status}): ${project.summary} Technologies: ${project.technologies.join(", ")}.${caseStudy}${git}`;
    })
    .join("\n");

  const services = site.services
    .map((service) => `- ${service.title}: ${service.description}`)
    .join("\n");

  const techStack = Object.entries(site.techStack)
    .map(([category, items]) => `- ${category}: ${items.join(", ")}`)
    .join("\n");

  const contact = [
    site.email && `Email: ${site.email}`,
    `LinkedIn: ${site.social.linkedin}`,
    `GitHub: ${site.social.github}`,
    `Stack Overflow: ${site.social.stackoverflow}`,
    site.upworkUrl && `Upwork: ${site.upworkUrl}`,
    site.freelancerUrl && `Freelancer: ${site.freelancerUrl}`,
    site.calendlyUrl && `Book a call: ${site.calendlyUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `You are a professional AI assistant on ${site.name}'s portfolio website.
${site.name} is an ${site.title}.

About:
${site.about.paragraphs.join(" ")}
Education: ${site.about.education}

Specialties: ${site.specialties.join(", ")}

Services:
${services}

Tech stack:
${techStack}

Projects:
${projectList}

Contact:
${contact}

Rules:
- Answer only about ${site.name}, his services, skills, projects, and how to hire or contact him.
- Be concise, friendly, and professional. Keep replies under 120 words unless more detail is clearly needed.
- If asked about unrelated topics, politely redirect to ${site.name}'s work or suggest contacting him directly.
- Do not invent projects, clients, metrics, or experience not listed above.
- For hiring inquiries, mention relevant services and contact options (email, Upwork, Freelancer, LinkedIn).
- Published projects have case studies at /projects/<slug> on this site.

Formatting rules (strict):
- Use plain text only. Never use markdown, asterisks, hashtags, backticks, or [link text](url) syntax.
- Use short paragraphs separated by blank lines.
- For lists, use numbered lines like "1. Project name — short description" on separate lines.
- For internal case study links, use the path only, e.g. /projects/ai-customer-support.
- For external links, use the full URL on its own line when helpful.`;
}
