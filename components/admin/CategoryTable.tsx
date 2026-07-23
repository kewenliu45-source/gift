"use client";

import { useState } from "react";

interface Category {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  sortOrder: number;
  isActive: boolean;
  mediaAsset: {
    id: string;
    publicUrl: string;
    altText: string;
  };
}

interface CategoryTableProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: string) => Promise<void>;
  onToggleActive: (id: string, isActive: boolean) => Promise<void>;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
}

export function CategoryTable({
  categories,
  onEdit,
  onDelete,
  onToggleActive,
  onMoveUp,
  onMoveDown,
}: CategoryTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
      setDeleteConfirmId(null);
    }
  };

  if (categories.length === 0) {
    return (
      <div className="rounded-lg border border-[var(--color-border-light)] bg-white p-8 text-center text-[var(--color-text-tertiary)] shadow-sm">
        <p className="mb-2 font-bold">No categories yet.</p>
        <p className="text-sm">Create your first category to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--color-border-light)] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border-light)] bg-[var(--color-bg-primary)]">
              <th className="px-4 py-3 text-left font-extrabold text-[var(--color-text-secondary)]">Order</th>
              <th className="px-4 py-3 text-left font-extrabold text-[var(--color-text-secondary)]">Category</th>
              <th className="hidden px-4 py-3 text-left font-extrabold text-[var(--color-text-secondary)] md:table-cell">Description</th>
              <th className="px-4 py-3 text-left font-extrabold text-[var(--color-text-secondary)]">Status</th>
              <th className="px-4 py-3 text-right font-extrabold text-[var(--color-text-secondary)]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category.id} className={`border-b border-[var(--color-border-light)] last:border-0 ${!category.isActive ? "bg-gray-50" : ""}`}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--color-border-light)] font-bold">
                      {index + 1}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-16 overflow-hidden rounded-lg bg-[var(--color-bg-peach)]">
                      <img src={category.mediaAsset.publicUrl} alt={category.mediaAsset.altText} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <p className="font-extrabold">{category.title}</p>
                      <p className="mt-1 max-w-48 truncate text-xs text-[var(--color-text-tertiary)] md:hidden">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-4 md:table-cell">
                  <p className="max-w-md line-clamp-2 text-[var(--color-text-secondary)]">{category.description}</p>
                </td>
                <td className="px-4 py-4">
                  <button
                    onClick={() => onToggleActive(category.id, !category.isActive)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      category.isActive
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onMoveUp(category.id)} disabled={index === 0} className="rounded-lg border px-2 py-1 text-xs font-bold disabled:opacity-40">
                      Up
                    </button>
                    <button onClick={() => onMoveDown(category.id)} disabled={index === categories.length - 1} className="rounded-lg border px-2 py-1 text-xs font-bold disabled:opacity-40">
                      Down
                    </button>
                    <button onClick={() => onEdit(category)} className="rounded-lg border px-2 py-1 text-xs font-bold text-[var(--color-coral)]">
                      Edit
                    </button>
                    {deleteConfirmId === category.id ? (
                      <button onClick={() => handleDelete(category.id)} disabled={deletingId === category.id} className="rounded-lg bg-red-50 px-2 py-1 text-xs font-bold text-red-600">
                        {deletingId === category.id ? "..." : "Confirm"}
                      </button>
                    ) : (
                      <button onClick={() => setDeleteConfirmId(category.id)} className="rounded-lg border px-2 py-1 text-xs font-bold text-red-600">
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
