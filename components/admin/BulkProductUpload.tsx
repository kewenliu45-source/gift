"use client";

import { useMemo, useRef, useState } from "react";

interface Category {
  id: string;
  title: string;
}

interface BulkProductUploadProps {
  categories: Category[];
  onCreate: (data: FormData) => Promise<void>;
  onComplete: () => Promise<void>;
}

interface UploadResult {
  filename: string;
  status: "pending" | "success" | "error";
  message?: string;
}

function titleFromFilename(filename: string) {
  return filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
}

export function BulkProductUpload({
  categories,
  onCreate,
  onComplete,
}: BulkProductUploadProps) {
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("Gift item available on request.");
  const [referencePrice, setReferencePrice] = useState("");
  const [platform, setPlatform] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<UploadResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previews = useMemo(
    () =>
      files.map((file) => ({
        file,
        title: titleFromFilename(file.name),
        previewUrl: URL.createObjectURL(file),
      })),
    [files]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(Array.from(e.target.files || []));
    setResults([]);
    setError(null);
  };

  const reset = () => {
    setFiles([]);
    setResults([]);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryId) {
      setError("Please select a category.");
      return;
    }

    if (!description.trim()) {
      setError("Default description is required.");
      return;
    }

    if (files.length === 0) {
      setError("Please select at least one image.");
      return;
    }

    setIsUploading(true);
    setError(null);

    const nextResults: UploadResult[] = files.map((file) => ({
      filename: file.name,
      status: "pending",
    }));
    setResults(nextResults);

    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", titleFromFilename(file.name) || `Product ${index + 1}`);
      formData.append("description", description.trim());
      formData.append("referencePrice", referencePrice.trim());
      formData.append("platform", platform.trim());
      formData.append("categoryId", categoryId);
      formData.append("sortOrder", index.toString());
      formData.append("isActive", "true");

      try {
        await onCreate(formData);
        nextResults[index] = { filename: file.name, status: "success" };
      } catch (err) {
        nextResults[index] = {
          filename: file.name,
          status: "error",
          message: err instanceof Error ? err.message : "Upload failed.",
        };
      }

      setResults([...nextResults]);
    }

    await onComplete();
    setIsUploading(false);

    if (nextResults.every((result) => result.status === "success")) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-semibold text-sm">Bulk Upload Products</h3>
          <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
            Create one product per selected image.
          </p>
        </div>
        {files.length > 0 && (
          <button type="button" onClick={reset} className="btn-ghost text-sm">
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bulk-product-category" className="block text-sm font-medium mb-1">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            id="bulk-product-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Images <span className="text-red-500">*</span>
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFileSelect}
            className="w-full text-sm text-[var(--color-text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[var(--color-coral)] file:text-white hover:file:bg-[var(--color-coral-hover)]"
          />
          <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
            JPEG, PNG, or WebP. Max 5 MB each.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="bulk-product-description" className="block text-sm font-medium mb-1">
          Default Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="bulk-product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={300}
          rows={2}
          className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent resize-none"
          required
        />
        <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
          {description.length}/300 characters
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bulk-product-price" className="block text-sm font-medium mb-1">
            Reference Price
          </label>
          <input
            id="bulk-product-price"
            type="text"
            value={referencePrice}
            onChange={(e) => setReferencePrice(e.target.value)}
            maxLength={50}
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
            placeholder="Price varies"
          />
        </div>

        <div>
          <label htmlFor="bulk-product-platform" className="block text-sm font-medium mb-1">
            Platform
          </label>
          <input
            id="bulk-product-platform"
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            maxLength={60}
            className="w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)] focus:border-transparent"
            placeholder="Taobao"
          />
        </div>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {previews.slice(0, 12).map(({ file, title, previewUrl }) => (
            <div key={`${file.name}-${file.lastModified}`} className="rounded-lg border border-[var(--color-border)] overflow-hidden">
              <div className="aspect-square bg-gray-100">
                <img src={previewUrl} alt={title} className="w-full h-full object-cover" />
              </div>
              <p className="px-2 py-1 text-xs truncate" title={title}>
                {title}
              </p>
            </div>
          ))}
        </div>
      )}

      {results.length > 0 && (
        <div className="rounded-lg bg-gray-50 p-3 text-xs space-y-1">
          {results.map((result) => (
            <div key={result.filename} className="flex justify-between gap-3">
              <span className="truncate">{result.filename}</span>
              <span
                className={
                  result.status === "success"
                    ? "text-green-700"
                    : result.status === "error"
                      ? "text-red-600"
                      : "text-[var(--color-text-tertiary)]"
                }
              >
                {result.status === "pending" ? "Pending" : result.status === "success" ? "Done" : result.message}
              </span>
            </div>
          ))}
        </div>
      )}

      {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}

      <button
        type="submit"
        disabled={isUploading || categories.length === 0 || files.length === 0}
        className="btn-primary text-sm disabled:opacity-50"
      >
        {isUploading ? "Uploading..." : `Upload ${files.length || ""} Products`}
      </button>
    </form>
  );
}
