import { ChatWidget } from "@/components/chat/ChatWidget";
import { getSiteSettings } from "@/lib/data/site";
import { getAssistantSettings } from "@/lib/types/cms";

export async function ChatWidgetLoader() {
  const site = await getSiteSettings();
  const assistant = getAssistantSettings(site);
  const greeting =
    assistant.greeting.trim() ||
    `Hi! I can answer questions about ${site.name}'s services, projects, and how to get in touch. What would you like to know?`;

  return <ChatWidget greeting={greeting} />;
}
