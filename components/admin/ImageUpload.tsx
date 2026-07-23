"use client";

import { useState, useRef } from "react";

interface ImageUploadProps {
  onUpload: (file: File, metadata: { title: string; altText: string }) => Promise<void>;
  isUploading?: boolean;
  error?: string | null;
}

export function ImageUpload({ onUpload, isUploading = false, error }: ImageUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      // Auto-fill alt text from filename
      if (!altText) {
        setAltText(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !title.trim()) return;

    await onUpload(selectedFile, { title: title.trim(), altText: altText.trim() });

    // Reset form on success
    setSelectedFile(null);
    setTitle("");
    setAltText("");
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-4">
      <h3 className="font-semibold text-sm">Upload New Image</h3>

      {/* File Input */}
      <div>
        <label className="block text-sm font-medium mb-1">Image File</label>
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

      {/* Preview */}
      {preview && (
        <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
          <img src={preview} alt="Preview" className="w-full h-full object-contain" />
        </div>
      )}

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Hero Banner 1"
          required
        />
      </div>

      {/* Alt Text */}
      <div>
        <label htmlFor="altText" className="block text-sm font-medium mb-1">
          Alt Text <span className="text-red-500">*</span>
        </label>
        <input
          id="altText"
          type="text"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
          maxLength={200}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
          placeholder="Description of the image for accessibility"
          required
        />
      </div>

      {/* Error */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={!selectedFile || !title.trim() || isUploading}
        className="btn-primary w-full text-sm disabled:opacity-50"
      >
        {isUploading ? "Uploading..." : "Upload Image"}
      </button>
    </form>
  );
}
