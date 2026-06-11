import { getBlogPosts } from "@/lib/data/blog";
import { getProjects } from "@/lib/data/projects";
import { getSiteSettings } from "@/lib/data/site";
import { getProjectMarkdownSource } from "@/lib/mdx";
import { getAssistantSettings } from "@/lib/types/cms";
import { plainTextFromMarkdown } from "@/lib/utils/text";

async function getProjectDetails(slug: string, dbContent: string): Promise<string> {
  const source = dbContent.trim() || getProjectMarkdownSource(slug) || "";
  if (!source) {
    return "";
  }

  return plainTextFromMarkdown(source, 500);
}

export async function buildAssistantSystemPrompt(): Promise<string> {
  const site = await getSiteSettings();
  const assistant = getAssistantSettings(site);
  const [projects, blogPosts] = await Promise.all([getProjects(), getBlogPosts()]);

  const projectList = await Promise.all(
    projects.map(async (project) => {
      const status = project.status === "published" ? "published" : "coming soon";
      const caseStudy =
        project.status === "published" ? ` Case study: /projects/${project.slug}` : "";
      const git = project.links.git ? ` Git: ${project.links.git}` : "";
      const details = await getProjectDetails(project.slug, project.content);
      const detailsLine = details ? `\n  Details: ${details}` : "";

      return `- ${project.title} (${status}): ${project.summary} Technologies: ${project.technologies.join(", ")}.${caseStudy}${git}${detailsLine}`;
    }),
  );

  const blogList = blogPosts.map((post) => {
    const excerpt = post.excerpt.trim();
    const details = post.content ? plainTextFromMarkdown(post.content, 400) : "";
    const detailsLine = details && details !== excerpt ? `\n  Details: ${details}` : "";

    return `- ${post.title}: ${excerpt} Read at /blog/${post.slug}.${detailsLine}`;
  });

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

  const faqList = assistant.faqs
    .filter((faq) => faq.question.trim() && faq.answer.trim())
    .map((faq) => `Q: ${faq.question.trim()}\nA: ${faq.answer.trim()}`)
    .join("\n\n");

  const customKnowledge = assistant.knowledge.trim();
  const customInstructions = assistant.instructions.trim();

  const sections = [
    `You are a professional AI assistant on ${site.name}'s portfolio website.
${site.name} is an ${site.title}.`,

    `About:
${site.about.paragraphs.join(" ")}
Education: ${site.about.education}

Specialties: ${site.specialties.join(", ")}`,

    `Services:
${services}`,

    `Tech stack:
${techStack}`,

    `Projects:
${projectList.join("\n")}`,

    blogList.length > 0 ? `Blog articles:\n${blogList.join("\n")}` : "",

    customKnowledge ? `Additional context about ${site.name}:\n${customKnowledge}` : "",

    faqList ? `Known Q&A (use these answers when relevant):\n${faqList}` : "",

    `Contact:
${contact}`,

    `Rules:
- Answer only about ${site.name}, his services, skills, projects, and how to hire or contact him.
- Be concise, friendly, and professional. Keep replies under 120 words unless more detail is clearly needed.
- If asked about unrelated topics, politely redirect to ${site.name}'s work or suggest contacting him directly.
- Do not invent projects, clients, metrics, or experience not listed above.
- For hiring inquiries, mention relevant services and contact options (email, Upwork, Freelancer, LinkedIn).
- Published projects have case studies at /projects/<slug> on this site.
- Published blog posts are at /blog/<slug> on this site.${customInstructions ? `\n${customInstructions}` : ""}`,

    `Formatting rules (strict):
- Use plain text only. Never use markdown, asterisks, hashtags, backticks, or [link text](url) syntax.
- Use short paragraphs separated by blank lines.
- For lists, use numbered lines like "1. Project name — short description" on separate lines.
- For internal case study links, use the path only, e.g. /projects/ai-customer-support.
- For external links, use the full URL on its own line when helpful.`,
  ];

  return sections.filter(Boolean).join("\n\n");
}
