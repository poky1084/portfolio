"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { deleteScreenshot, saveScreenshot, updateProjectCover } from "@/lib/admin/actions";
import type { DbProjectScreenshot } from "@/lib/types/cms";

type ProjectGalleryManagerProps = {
  projectId: string;
  screenshots: DbProjectScreenshot[];
  coverImageUrl: string;
  onCoverChange: (url: string) => void;
};

type ScreenshotEdit = {
  alt: string;
  caption: string;
};

function editsFromScreenshots(screenshots: DbProjectScreenshot[]) {
  return Object.fromEntries(
    screenshots.map((screenshot) => [
      screenshot.id,
      { alt: screenshot.alt, caption: screenshot.caption },
    ]),
  );
}

export function ProjectGalleryManager({
  projectId,
  screenshots,
  coverImageUrl,
  onCoverChange,
}: ProjectGalleryManagerProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [newImage, setNewImage] = useState({ src: "", alt: "", caption: "" });
  const [edits, setEdits] = useState<Record<string, ScreenshotEdit>>(() =>
    editsFromScreenshots(screenshots),
  );

  useEffect(() => {
    setEdits(editsFromScreenshots(screenshots));
  }, [screenshots]);

  async function handleAdd() {
    if (!newImage.src) {
      setError("Upload an image before adding it to the gallery.");
      return;
    }

    setAdding(true);
    setError("");

    const result = await saveScreenshot({
      project_id: projectId,
      src: newImage.src,
      alt: newImage.alt,
      caption: newImage.caption,
      sort_order: screenshots.length,
    });

    setAdding(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setNewImage({ src: "", alt: "", caption: "" });
    router.refresh();
  }

  async function handleSave(screenshot: DbProjectScreenshot) {
    const edit = edits[screenshot.id];
    if (!edit) return;

    setBusyId(screenshot.id);
    setError("");

    const result = await saveScreenshot({
      id: screenshot.id,
      project_id: projectId,
      src: screenshot.src,
      alt: edit.alt,
      caption: edit.caption,
      sort_order: screenshot.sort_order,
    });

    setBusyId(null);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.refresh();
  }

  async function handleSetCover(url: string) {
    setError("");

    const result = await updateProjectCover(projectId, url);

    if (result.error) {
      setError(result.error);
      return;
    }

    onCoverChange(url);
    router.refresh();
  }

  async function handleDelete(screenshot: DbProjectScreenshot) {
    if (!confirm("Remove this gallery image?")) return;

    setBusyId(screenshot.id);
    setError("");

    const result = await deleteScreenshot(screenshot.id, projectId);

    setBusyId(null);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (coverImageUrl === screenshot.src) {
      await updateProjectCover(projectId, "");
      onCoverChange("");
    }

    router.refresh();
  }

  async function handleMove(screenshot: DbProjectScreenshot, direction: "up" | "down") {
    const index = screenshots.findIndex((item) => item.id === screenshot.id);
    const swapIndex = direction === "up" ? index - 1 : index + 1;

    if (swapIndex < 0 || swapIndex >= screenshots.length) return;

    const other = screenshots[swapIndex];
    setBusyId(screenshot.id);
    setError("");

    const first = await saveScreenshot({
      id: screenshot.id,
      project_id: projectId,
      src: screenshot.src,
      alt: edits[screenshot.id]?.alt ?? screenshot.alt,
      caption: edits[screenshot.id]?.caption ?? screenshot.caption,
      sort_order: other.sort_order,
    });

    if (first.error) {
      setBusyId(null);
      setError(first.error);
      return;
    }

    const second = await saveScreenshot({
      id: other.id,
      project_id: projectId,
      src: other.src,
      alt: edits[other.id]?.alt ?? other.alt,
      caption: edits[other.id]?.caption ?? other.caption,
      sort_order: screenshot.sort_order,
    });

    setBusyId(null);

    if (second.error) {
      setError(second.error);
      return;
    }

    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-foreground">Gallery images</h3>
        <p className="mt-1 text-sm text-muted">
          Shown in the case study gallery. Use &quot;Set as cover&quot; to reuse a gallery image as the
          project cover.
        </p>
      </div>

      {screenshots.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-6 text-sm text-muted">
          No gallery images yet. Add one below.
        </p>
      ) : (
        <div className="space-y-4">
          {screenshots.map((screenshot, index) => {
            const edit = edits[screenshot.id] ?? { alt: screenshot.alt, caption: screenshot.caption };
            const isCover = coverImageUrl === screenshot.src;
            const isBusy = busyId === screenshot.id;

            return (
              <div
                key={screenshot.id}
                className="rounded-xl border border-border bg-surface/40 p-4"
              >
                <div className="flex flex-col gap-4 md:flex-row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={screenshot.src}
                    alt={edit.alt || "Gallery preview"}
                    className="h-28 w-full rounded-lg border border-border object-cover md:w-44"
                  />
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <Field
                        label="Alt text"
                        value={edit.alt}
                        onChange={(value) =>
                          setEdits({
                            ...edits,
                            [screenshot.id]: { ...edit, alt: value },
                          })
                        }
                      />
                      <Field
                        label="Caption"
                        value={edit.caption}
                        onChange={(value) =>
                          setEdits({
                            ...edits,
                            [screenshot.id]: { ...edit, caption: value },
                          })
                        }
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleSave(screenshot)}
                        className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm font-medium text-foreground hover:bg-surface disabled:opacity-60"
                      >
                        {isBusy ? "Saving..." : "Save"}
                      </button>
                      <button
                        type="button"
                        disabled={isCover}
                        onClick={() => handleSetCover(screenshot.src)}
                        className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm font-medium text-foreground hover:bg-surface disabled:opacity-60"
                      >
                        {isCover ? "Current cover" : "Set as cover"}
                      </button>
                      <button
                        type="button"
                        disabled={index === 0 || isBusy}
                        onClick={() => handleMove(screenshot, "up")}
                        className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-foreground hover:bg-surface disabled:opacity-60"
                      >
                        Move up
                      </button>
                      <button
                        type="button"
                        disabled={index === screenshots.length - 1 || isBusy}
                        onClick={() => handleMove(screenshot, "down")}
                        className="rounded-lg border border-border bg-white px-3 py-1.5 text-sm text-foreground hover:bg-surface disabled:opacity-60"
                      >
                        Move down
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(screenshot)}
                        className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-border bg-white p-4">
        <h4 className="text-sm font-medium text-foreground">Add gallery image</h4>
        <div className="mt-4 space-y-4">
          <ImageUpload
            label="Image"
            value={newImage.src}
            onChange={(url) => setNewImage({ ...newImage, src: url })}
            folder="projects"
          />
          <div className="grid gap-3 md:grid-cols-2">
            <Field
              label="Alt text"
              value={newImage.alt}
              onChange={(value) => setNewImage({ ...newImage, alt: value })}
            />
            <Field
              label="Caption"
              value={newImage.caption}
              onChange={(value) => setNewImage({ ...newImage, caption: value })}
            />
          </div>
          <button
            type="button"
            disabled={adding || !newImage.src}
            onClick={handleAdd}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
          >
            {adding ? "Adding..." : "Add to gallery"}
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Field({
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
      <label className="mb-1 block text-xs font-medium text-muted">{label}</label>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
      />
    </div>
  );
}
