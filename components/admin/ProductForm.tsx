"use client";

import { useState, useRef } from "react";

interface Category {
  id: string;
  title: string;
}

interface ProductFormProps {
  categories: Category[];
  onSubmit: (data: FormData) => Promise<void>;
  onCancel: () => void;
  initialData?: {
    id?: string;
    title: string;
    description: string;
    referencePrice: string;
    platform: string;
    categoryId: string;
    mediaAssetUrl?: string;
  };
  isEditing?: boolean;
}

export function ProductForm({
  categories,
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
}: ProductFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [referencePrice, setReferencePrice] = useState(initialData?.referencePrice || "");
  const [platform, setPlatform] = useState(initialData?.platform || "");
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || "");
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
    if (!title.trim() || !description.trim() || !categoryId) {
      setError("Title, description, and category are required.");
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
      formData.append("referencePrice", referencePrice.trim());
      formData.append("platform", platform.trim());
      formData.append("categoryId", categoryId);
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
        {isEditing ? "Edit Product" : "Create New Product"}
      </h3>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Image {!isEditing && <span className="text-red-500">*</span>}
        </label>
        {preview && (
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2 max-w-xs">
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

      {/* Category */}
      <div>
        <label htmlFor="product-category" className="block text-sm font-medium mb-1">
          Category <span className="text-red-500">*</span>
        </label>
        <select
          id="product-category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          required
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.title}
            </option>
          ))}
        </select>
      </div>

      {/* Title */}
      <div>
        <label htmlFor="product-title" className="block text-sm font-medium mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="product-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Sanrio Cinnamoroll Plush"
          required
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          {title.length}/120 characters
        </p>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="product-description" className="block text-sm font-medium mb-1">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={300}
          rows={3}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent resize-none"
          placeholder="Cute Cinnamoroll plush toy from Sanrio."
          required
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          {description.length}/300 characters
        </p>
      </div>

      {/* Reference Price */}
      <div>
        <label htmlFor="product-price" className="block text-sm font-medium mb-1">
          Reference Price
        </label>
        <input
          id="product-price"
          type="text"
          value={referencePrice}
          onChange={(e) => setReferencePrice(e.target.value)}
          maxLength={50}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="From $18"
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          Examples: &quot;From $18&quot;, &quot;Estimated $35&quot;, &quot;Price varies&quot;
        </p>
      </div>

      {/* Platform */}
      <div>
        <label htmlFor="product-platform" className="block text-sm font-medium mb-1">
          Platform
        </label>
        <input
          id="product-platform"
          type="text"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          maxLength={60}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Taobao"
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          Examples: &quot;Taobao&quot;, &quot;Tmall&quot;, &quot;Pop Mart&quot;, &quot;JD.com&quot;
        </p>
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
              : "Create Product"}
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
