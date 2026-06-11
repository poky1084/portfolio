import { AssistantForm } from "@/components/admin/AssistantForm";
import { getAdminSiteSettings } from "@/lib/admin/actions";
import { buildAssistantSystemPrompt } from "@/lib/assistant-context";
import { getSiteSettings } from "@/lib/data/site";
import { getAssistantSettings } from "@/lib/types/cms";

export default async function AdminAssistantPage() {
  const settings = (await getAdminSiteSettings()) ?? (await getSiteSettings());
  const assistant = getAssistantSettings(settings);
  const promptPreview = await buildAssistantSystemPrompt();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">AI Assistant</h1>
      <p className="mt-2 text-muted">
        Train the site chatbot with custom knowledge, FAQs, and behavior. Project summaries,
        blog posts, and site settings are included automatically.
      </p>
      <div className="mt-8 rounded-xl border border-border bg-white p-6">
        <AssistantForm assistant={assistant} promptPreview={promptPreview} />
      </div>
    </div>
  );
}
