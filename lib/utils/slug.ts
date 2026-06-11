export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeSlug(slug: string, fallbackTitle: string): string {
  const normalized = slugify(slug);
  if (normalized) {
    return normalized;
  }
  return slugify(fallbackTitle);
}
