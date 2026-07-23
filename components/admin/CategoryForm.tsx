"use client";

import { useState, useRef } from "react";

interface CategoryFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  onCancel: () => void;
  initialData?: {
    id?: string;
    title: string;
    description: string;
    ctaLabel: string;
    mediaAssetUrl?: string;
  };
  isEditing?: boolean;
}

export function CategoryForm({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
}: CategoryFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [ctaLabel, setCtaLabel] = useState(initialData?.ctaLabel || "Ask on WeChat");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(initialData?.mediaAssetUrl || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

    if (!isEditing && !selectedFile) {
      setError("Please upload an image.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("ctaLabel", ctaLabel.trim());
      if (selectedFile) {
        formData.append("file", selectedFile);
      }

      await onSubmit(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-4">
      <h3 className="font-semibold text-sm">
        {isEditing ? "Edit Category" : "Create New Category"}
      </h3>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Image {!isEditing && <span className="text-red-500">*</span>}
        </label>
        {preview && (
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-2">
            <img src={preview} alt="Preview" className="w-full h-full object-contain" />
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="w-full text-sm text-[var(--color-text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[var(--color-coral)] file:text-white hover:file:bg-[var(--color-coral-hover)]"
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          JPEG, PNG, or WebP. Max 5 MB.
        </p>
      </div>

      {/* Title */}
      <div>
        <label htmlFor="category-title" className="block text-sm font-medium mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="category-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={80}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Plush Toys"
          required
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          {title.length}/80 characters
        </p>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="category-description" className="block text-sm font-medium mb-1">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="category-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={240}
          rows={3}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent resize-none"
          placeholder="Cute stuffed animals, character plushies, and collectible soft toys."
          required
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          {description.length}/240 characters
        </p>
      </div>

      {/* CTA Label */}
      <div>
        <label htmlFor="category-cta" className="block text-sm font-medium mb-1">
          CTA Label
        </label>
        <input
          id="category-cta"
          type="text"
          value={ctaLabel}
          onChange={(e) => setCtaLabel(e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Ask on WeChat"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary text-sm disabled:opacity-50"
        >
          {isSubmitting
            ? isEditing
              ? "Saving..."
              : "Creating..."
            : isEditing
              ? "Save Changes"
              : "Create Category"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-ghost text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
