"use client";

import { useState } from "react";

interface Product {
  id: string;
  title: string;
  description: string;
  referencePrice: string;
  platform: string;
  sortOrder: number;
  isActive: boolean;
  categoryId: string;
  mediaAsset: {
    id: string;
    publicUrl: string;
    altText: string;
  };
  category: {
    id: string;
    title: string;
  };
}

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => Promise<void>;
  onToggleActive: (id: string, isActive: boolean) => Promise<void>;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
}

export function ProductTable({
  products,
  onEdit,
  onDelete,
  onToggleActive,
  onMoveUp,
  onMoveDown,
}: ProductTableProps) {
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

  if (products.length === 0) {
    return (
      <div className="card p-8 text-center text-[var(--color-text-tertiary)]">
        <p className="mb-2">No products yet.</p>
        <p className="text-sm">Create your first product to get started.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-[var(--color-border)]">
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)]">
                Image
              </th>
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)]">
                Title
              </th>
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)] hidden md:table-cell">
                Category
              </th>
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)] hidden lg:table-cell">
                Price
              </th>
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)] hidden lg:table-cell">
                Platform
              </th>
              <th className="text-left px-4 py-3 font-medium text-[var(--color-text-secondary)]">
                Status
              </th>
              <th className="text-right px-4 py-3 font-medium text-[var(--color-text-secondary)]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={`border-b border-[var(--color-border)] last:border-0 ${
                  !product.isActive ? "bg-gray-50" : ""
                }`}
              >
                {/* Image */}
                <td className="px-4 py-3">
                  <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden">
                    <img
                      src={product.mediaAsset.publicUrl}
                      alt={product.mediaAsset.altText}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </td>

                {/* Title */}
                <td className="px-4 py-3">
                  <p className="font-medium">{product.title}</p>
                  <p className="text-xs text-[var(--color-text-tertiary)] md:hidden mt-1">
                    {product.category.title}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)] lg:hidden mt-1">
                    {product.referencePrice && `${product.referencePrice} · `}
                    {product.platform}
                  </p>
                </td>

                {/* Category */}
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-[var(--color-text-secondary)]">
                    {product.category.title}
                  </span>
                </td>

                {/* Price */}
                <td className="px-4 py-3 hidden lg:table-cell">
                  <span className="text-[var(--color-text-secondary)]">
                    {product.referencePrice || "—"}
                  </span>
                </td>

                {/* Platform */}
                <td className="px-4 py-3 hidden lg:table-cell">
                  <span className="text-[var(--color-text-secondary)]">
                    {product.platform || "—"}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <button
                    onClick={() => onToggleActive(product.id, !product.isActive)}
                    className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                      product.isActive
                        ? "bg-green-100 text-green-800 hover:bg-green-200"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </button>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onMoveUp(product.id)}
                      disabled={index === 0}
                      className="text-xs text-[var(--color-text-secondary)] hover:underline disabled:opacity-50"
                      title="Move up"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => onMoveDown(product.id)}
                      disabled={index === products.length - 1}
                      className="text-xs text-[var(--color-text-secondary)] hover:underline disabled:opacity-50"
                      title="Move down"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => onEdit(product)}
                      className="text-xs text-[var(--color-coral)] hover:underline"
                    >
                      Edit
                    </button>
                    {deleteConfirmId === product.id ? (
                      <div className="flex gap-1 items-center">
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deletingId === product.id}
                          className="text-xs text-red-600 hover:underline"
                        >
                          {deletingId === product.id ? "..." : "Yes"}
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="text-xs text-[var(--color-text-tertiary)] hover:underline"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(product.id)}
                        className="text-xs text-red-600 hover:underline"
                      >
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
