import { NavigationLink } from "@/components/ui/NavigationLink";

type ChatMessageContentProps = {
  content: string;
};

const urlPattern = /(https?:\/\/[^\s]+|\/projects\/[a-z0-9-]+)/g;
const markdownLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
const boldPattern = /\*\*([^*]+)\*\*/g;

function normalizeContent(content: string | undefined | null): string {
  return (content ?? "")
    .replace(markdownLinkPattern, "$2")
    .replace(boldPattern, "$1")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .trim();
}

function renderInlineText(text: string, isUser: boolean) {
  const parts = text.split(urlPattern);

  return parts.map((part, index) => {
    if (part.match(urlPattern)) {
      const isInternal = part.startsWith("/");

      if (isInternal) {
        return (
          <NavigationLink
            key={`${part}-${index}`}
            href={part}
            className={`break-all underline underline-offset-2 ${
              isUser ? "text-white" : "text-accent hover:text-accent-hover"
            }`}
          >
            View case study
          </NavigationLink>
        );
      }

      return (
        <a
          key={`${part}-${index}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className={`break-all underline underline-offset-2 ${
            isUser ? "text-white" : "text-accent hover:text-accent-hover"
          }`}
        >
          {part}
        </a>
      );
    }

    return <span key={`${part}-${index}`}>{part}</span>;
  });
}

function renderBlock(block: string, isUser: boolean, blockIndex: number) {
  const lines = block.split("\n").filter((line) => line.trim().length > 0);
  const isList = lines.every((line) => /^(\d+\.|•)\s/.test(line.trim()));

  if (isList) {
    return (
      <ul
        key={`block-${blockIndex}`}
        className={`space-y-1.5 pl-1 ${isUser ? "text-white" : "text-foreground"}`}
      >
        {lines.map((line, index) => (
          <li key={`${line}-${index}`} className="break-words leading-relaxed">
            {renderInlineText(line.replace(/^(\d+\.|•)\s+/, ""), isUser)}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p
      key={`block-${blockIndex}`}
      className={`leading-relaxed ${isUser ? "text-white" : "text-foreground"}`}
    >
      {renderInlineText(block, isUser)}
    </p>
  );
}

export function ChatMessageContent({ content, isUser = false }: ChatMessageContentProps & { isUser?: boolean }) {
  const normalized = normalizeContent(content);
  const blocks = normalized.split(/\n{2,}/);

  return (
    <div className="min-w-0 space-y-2.5 break-words">
      {blocks.map((block, index) => renderBlock(block, isUser, index))}
    </div>
  );
}
