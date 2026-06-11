"use client";

import { ChatMessageContent } from "@/components/chat/ChatMessageContent";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type ChatWidgetProps = {
  greeting?: string;
};

const defaultGreeting =
  "Hi! I can answer questions about my services, projects, and how to get in touch. What would you like to know?";

function toMessageContent(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function ChatWidget({ greeting }: ChatWidgetProps) {
  const starterMessage: Message = {
    role: "assistant",
    content: toMessageContent(greeting) || defaultGreeting,
  };

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([starterMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const trimmed = input.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.slice(1),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to get a response.");
      }

      const reply = toMessageContent(data.message);
      if (!reply) {
        throw new Error("No response from the assistant.");
      }

      setMessages((current) => [...current, { role: "assistant", content: reply }]);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex h-[min(520px,calc(100vh-6rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">AI Assistant</p>
              <p className="text-xs text-muted">Ask about my work</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md px-2 py-1 text-sm text-muted transition-colors hover:bg-white hover:text-foreground"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-x-hidden overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex min-w-0 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`min-w-0 max-w-[90%] break-words rounded-2xl px-3.5 py-2.5 text-sm ${
                    message.role === "user"
                      ? "bg-accent text-white"
                      : "border border-border bg-white text-foreground shadow-sm"
                  }`}
                >
                  <ChatMessageContent
                    content={message.content}
                    isUser={message.role === "user"}
                  />
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-surface px-3 py-2 text-sm text-muted">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {error && (
            <p className="border-t border-border px-4 py-2 text-xs text-red-600">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="border-t border-border p-3">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about services, projects..."
                className="flex-1 rounded-lg border border-border px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-medium text-foreground shadow-lg transition-colors hover:border-gray-300 hover:bg-surface"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
          AI
        </span>
        Ask about my work
      </button>
    </div>
  );
}
