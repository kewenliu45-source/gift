"use client";

import { useState } from "react";

interface HomepageImage {
  id: string;
  title: string;
  altText: string;
  sortOrder: number;
  isActive: boolean;
  mediaAsset: {
    id: string;
    publicUrl: string;
    altText: string;
  };
}

interface ImageCardProps {
  image: HomepageImage;
  onUpdate: (id: string, data: FormData) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  isFirst: boolean;
  isLast: boolean;
}

export function ImageCard({
  image,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: ImageCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [title, setTitle] = useState(image.title);
  const [altText, setAltText] = useState(image.altText);
  const [replaceFile, setReplaceFile] = useState<File | null>(null);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("altText", altText);
      if (replaceFile) formData.append("file", replaceFile);
      await onUpdate(image.id, formData);
      setIsEditing(false);
      setReplaceFile(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async () => {
    const formData = new FormData();
    formData.append("isActive", (!image.isActive).toString());
    await onUpdate(image.id, formData);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(image.id);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className={`overflow-hidden rounded-lg border border-[var(--color-border-light)] bg-white shadow-sm ${!image.isActive ? "opacity-60" : ""}`}>
      <div className="relative aspect-video bg-[var(--color-bg-peach)]">
        <img src={image.mediaAsset.publicUrl} alt={image.mediaAsset.altText} className="h-full w-full object-cover" />
        <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${image.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
          {image.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="p-4">
        {isEditing ? (
          <div className="space-y-3">
            <label className="block text-xs font-bold">
              Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-normal"
              />
            </label>
            <label className="block text-xs font-bold">
              Alt Text
              <input
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                maxLength={200}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-normal"
              />
            </label>
            <label className="block text-xs font-bold">
              Replace Image
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setReplaceFile(e.target.files?.[0] || null)}
                className="mt-1 w-full text-xs font-normal"
              />
            </label>
            <div className="flex gap-2">
              <button onClick={handleSave} disabled={isSaving} className="btn-primary px-3 py-2 text-xs">
                {isSaving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setTitle(image.title);
                  setAltText(image.altText);
                  setReplaceFile(null);
                }}
                className="btn-ghost px-3 py-2 text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="truncate text-sm font-extrabold">{image.title}</h3>
            <p className="mt-1 truncate text-xs text-[var(--color-text-tertiary)]">{image.altText}</p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              <button onClick={() => onMoveUp(image.id)} disabled={isFirst} className="rounded-lg border px-2 py-2 text-xs font-bold disabled:opacity-40" title="Move up">
                Up
              </button>
              <button onClick={() => onMoveDown(image.id)} disabled={isLast} className="rounded-lg border px-2 py-2 text-xs font-bold disabled:opacity-40" title="Move down">
                Down
              </button>
              <button onClick={() => setIsEditing(true)} className="rounded-lg border px-2 py-2 text-xs font-bold text-[var(--color-coral)]">
                Edit
              </button>
              <button onClick={handleToggleActive} className="rounded-lg border px-2 py-2 text-xs font-bold text-[var(--color-text-secondary)]">
                {image.isActive ? "Off" : "On"}
              </button>
              {showDeleteConfirm ? (
                <button onClick={handleDelete} disabled={isDeleting} className="rounded-lg bg-red-50 px-2 py-2 text-xs font-bold text-red-600">
                  {isDeleting ? "..." : "Yes"}
                </button>
              ) : (
                <button onClick={() => setShowDeleteConfirm(true)} className="rounded-lg border px-2 py-2 text-xs font-bold text-red-600">
                  Delete
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
