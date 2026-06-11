"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getAssistantPromptPreview, saveAssistantSettings } from "@/lib/admin/actions";
import type { AssistantSettings } from "@/lib/types/cms";

type AssistantFormProps = {
  assistant: AssistantSettings;
  promptPreview: string;
};

export function AssistantForm({ assistant, promptPreview }: AssistantFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(assistant);
  const [preview, setPreview] = useState(promptPreview);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [refreshingPreview, setRefreshingPreview] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const result = await saveAssistantSettings(form);
    setSaving(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    const nextPreview = await getAssistantPromptPreview();
    setPreview(nextPreview);
    router.refresh();
  }

  async function handleRefreshPreview() {
    setRefreshingPreview(true);
    try {
      const nextPreview = await getAssistantPromptPreview();
      setPreview(nextPreview);
    } finally {
      setRefreshingPreview(false);
    }
  }

  function updateFaq(index: number, field: "question" | "answer", value: string) {
    setForm((current) => ({
      ...current,
      faqs: current.faqs.map((faq, faqIndex) =>
        faqIndex === index ? { ...faq, [field]: value } : faq,
      ),
    }));
  }

  function addFaq() {
    setForm((current) => ({
      ...current,
      faqs: [...current.faqs, { question: "", answer: "" }],
    }));
  }

  function removeFaq(index: number) {
    setForm((current) => ({
      ...current,
      faqs: current.faqs.filter((_, faqIndex) => faqIndex !== index),
    }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">Custom knowledge</h2>
          <p className="mt-1 text-sm text-muted">
            Add facts the assistant should know: rates, availability, preferred project types,
            background, or anything not covered by projects and settings.
          </p>
        </div>
        <TextArea
          label="Knowledge"
          value={form.knowledge}
          onChange={(value) => setForm({ ...form, knowledge: value })}
          rows={8}
          placeholder="Example: I specialize in AI automation for e-commerce. Typical projects run 4–12 weeks. I work with startups and SMBs worldwide."
        />
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">FAQ pairs</h2>
          <p className="mt-1 text-sm text-muted">
            Precise answers for common questions. The assistant will prefer these over guessing.
          </p>
        </div>

        <div className="space-y-4">
          {form.faqs.map((faq, index) => (
            <div key={index} className="rounded-lg border border-border p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">FAQ {index + 1}</p>
                <button
                  type="button"
                  onClick={() => removeFaq(index)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                <Input
                  label="Question"
                  value={faq.question}
                  onChange={(value) => updateFaq(index, "question", value)}
                  placeholder="What is your hourly rate?"
                />
                <TextArea
                  label="Answer"
                  value={faq.answer}
                  onChange={(value) => updateFaq(index, "answer", value)}
                  rows={3}
                  placeholder="Project-based pricing starts at..."
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addFaq}
          className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-surface"
        >
          Add FAQ
        </button>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">Behavior</h2>
          <p className="mt-1 text-sm text-muted">
            Optional tone and rules for the assistant. Leave blank to use defaults.
          </p>
        </div>
        <TextArea
          label="Custom instructions"
          value={form.instructions}
          onChange={(value) => setForm({ ...form, instructions: value })}
          rows={4}
          placeholder="Example: Always mention that I offer a free 30-minute discovery call for new clients."
        />
        <TextArea
          label="Chat greeting"
          value={form.greeting}
          onChange={(value) => setForm({ ...form, greeting: value })}
          rows={2}
          placeholder="Hi! I can answer questions about my services, projects, and how to get in touch."
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium text-foreground">Context preview</h2>
            <p className="mt-1 text-sm text-muted">
              This is what gets sent to the AI on each chat (read-only). Save first, then refresh
              to see updates from projects and blog posts.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefreshPreview}
            disabled={refreshingPreview}
            className="shrink-0 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-surface disabled:opacity-60"
          >
            {refreshingPreview ? "Refreshing..." : "Refresh preview"}
          </button>
        </div>
        <textarea
          readOnly
          value={preview}
          rows={16}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs leading-relaxed text-foreground outline-none"
        />
      </section>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save assistant settings"}
      </button>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-foreground">{label}</label>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-foreground">{label}</label>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
