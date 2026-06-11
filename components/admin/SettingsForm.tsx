"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { saveSiteSettings } from "@/lib/admin/actions";
import type { SiteSettingsData } from "@/lib/types/cms";

type SettingsFormProps = {
  settings: SiteSettingsData;
};

export function SettingsForm({ settings }: SettingsFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(settings);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const result = await saveSiteSettings(form);
    setSaving(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Input label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
        <Input label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
        <Input label="Calendly URL" value={form.calendlyUrl} onChange={(v) => setForm({ ...form, calendlyUrl: v })} />
        <Input label="Upwork URL" value={form.upworkUrl} onChange={(v) => setForm({ ...form, upworkUrl: v })} />
        <Input label="Freelancer URL" value={form.freelancerUrl} onChange={(v) => setForm({ ...form, freelancerUrl: v })} />
      </div>
      <Input label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
      <Input label="Hero headline" value={form.hero.headline} onChange={(v) => setForm({ ...form, hero: { ...form.hero, headline: v } })} />
      <Input label="Hero subheadline" value={form.hero.subheadline} onChange={(v) => setForm({ ...form, hero: { ...form.hero, subheadline: v } })} />
      <Input label="Education" value={form.about.education} onChange={(v) => setForm({ ...form, about: { ...form.about, education: v } })} />
      <div className="grid gap-4 md:grid-cols-3">
        <Input label="LinkedIn" value={form.social.linkedin} onChange={(v) => setForm({ ...form, social: { ...form.social, linkedin: v } })} />
        <Input label="GitHub" value={form.social.github} onChange={(v) => setForm({ ...form, social: { ...form.social, github: v } })} />
        <Input label="Stack Overflow" value={form.social.stackoverflow} onChange={(v) => setForm({ ...form, social: { ...form.social, stackoverflow: v } })} />
      </div>
      <ImageUpload
        label="Profile photo"
        value={form.photo}
        onChange={(url) => setForm({ ...form, photo: url })}
        folder="profile"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={saving}
        className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-foreground">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
