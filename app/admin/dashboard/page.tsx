"use client";

import { useState, useEffect, useCallback } from "react";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { ImageCard } from "@/components/admin/ImageCard";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { CategoryTable } from "@/components/admin/CategoryTable";
import { ProductForm } from "@/components/admin/ProductForm";
import { ProductTable } from "@/components/admin/ProductTable";
import { BulkProductUpload } from "@/components/admin/BulkProductUpload";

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

export default function AdminDashboardPage() {
  // State
  const [images, setImages] = useState<HomepageImage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingImages, setIsLoadingImages] = useState(true);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Fetch data
  const fetchImages = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/homepage-images");
      if (response.ok) {
        const data = await response.json();
        setImages(data);
      }
    } catch (err) {
      console.error("Fetch images error:", err);
    } finally {
      setIsLoadingImages(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (err) {
      console.error("Fetch categories error:", err);
    } finally {
      setIsLoadingCategories(false);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/products");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Fetch products error:", err);
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    fetchImages();
    fetchCategories();
    fetchProducts();
  }, [fetchImages, fetchCategories, fetchProducts]);

  // Image handlers
  const handleImageUpload = async (file: File, metadata: { title: string; altText: string }) => {
    setIsUploadingImage(true);
    setImageUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", metadata.title);
      formData.append("altText", metadata.altText);

      const response = await fetch("/api/admin/homepage-images", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Upload failed.");
      }

      await fetchImages();
    } catch (err) {
      setImageUploadError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleImageUpdate = async (id: string, formData: FormData) => {
    const response = await fetch(`/api/admin/homepage-images/${id}`, {
      method: "PATCH",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Update failed.");
    }

    await fetchImages();
  };

  const handleImageDelete = async (id: string) => {
    const response = await fetch(`/api/admin/homepage-images/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Delete failed.");
    }

    await fetchImages();
  };

  const handleImageMove = async (id: string, direction: "up" | "down") => {
    const currentIndex = images.findIndex((img) => img.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= images.length) return;

    const newOrder = [...images];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];

    const orderedIds = newOrder.map((img) => img.id);

    const response = await fetch("/api/admin/homepage-images/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds }),
    });

    if (response.ok) {
      await fetchImages();
    }
  };

  // Category handlers
  const handleCategoryCreate = async (formData: FormData) => {
    const response = await fetch("/api/admin/categories", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Create failed.");
    }

    setShowCategoryForm(false);
    await fetchCategories();
  };

  const handleCategoryUpdate = async (formData: FormData) => {
    if (!editingCategory) return;

    const response = await fetch(`/api/admin/categories/${editingCategory.id}`, {
      method: "PATCH",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Update failed.");
    }

    setEditingCategory(null);
    await fetchCategories();
  };

  const handleCategoryDelete = async (id: string) => {
    const response = await fetch(`/api/admin/categories/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Delete failed.");
    }

    await fetchCategories();
  };

  const handleCategoryToggleActive = async (id: string, isActive: boolean) => {
    const formData = new FormData();
    formData.append("isActive", isActive.toString());

    const response = await fetch(`/api/admin/categories/${id}`, {
      method: "PATCH",
      body: formData,
    });

    if (response.ok) {
      await fetchCategories();
    }
  };

  const handleCategoryMove = async (id: string, direction: "up" | "down") => {
    const currentIndex = categories.findIndex((cat) => cat.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= categories.length) return;

    const newOrder = [...categories];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];

    const orderedIds = newOrder.map((cat) => cat.id);

    const response = await fetch("/api/admin/categories/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds }),
    });

    if (response.ok) {
      await fetchCategories();
    }
  };

  // Product handlers
  const handleProductCreate = async (formData: FormData) => {
    const response = await fetch("/api/admin/products", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Create failed.");
    }

    setShowProductForm(false);
    await fetchProducts();
  };

  const handleBulkProductCreate = async (formData: FormData) => {
    const response = await fetch("/api/admin/products", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Create failed.");
    }
  };

  const handleProductUpdate = async (formData: FormData) => {
    if (!editingProduct) return;

    const response = await fetch(`/api/admin/products/${editingProduct.id}`, {
      method: "PATCH",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Update failed.");
    }

    setEditingProduct(null);
    await fetchProducts();
  };

  const handleProductDelete = async (id: string) => {
    const response = await fetch(`/api/admin/products/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || "Delete failed.");
    }

    await fetchProducts();
  };

  const handleProductToggleActive = async (id: string, isActive: boolean) => {
    const formData = new FormData();
    formData.append("isActive", isActive.toString());

    const response = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      body: formData,
    });

    if (response.ok) {
      await fetchProducts();
    }
  };

  const handleProductMove = async (id: string, direction: "up" | "down") => {
    const currentIndex = products.findIndex((prod) => prod.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= products.length) return;

    const newOrder = [...products];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];

    const orderedIds = newOrder.map((prod) => prod.id);

    const response = await fetch("/api/admin/products/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds }),
    });

    if (response.ok) {
      await fetchProducts();
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="eyebrow mb-2">Owner admin</p>
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <p className="mt-2 text-[var(--color-text-secondary)]">
            Manage homepage images and product categories shown on the public website.
          </p>
        </div>

        {/* Homepage Images Section */}
        <section id="homepage-images" className="mb-12 rounded-lg bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Homepage Images</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                These images create the warm product showcase feeling on the homepage.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upload Form */}
            <div className="lg:col-span-1">
              <ImageUpload
                onUpload={handleImageUpload}
                isUploading={isUploadingImage}
                error={imageUploadError}
              />
            </div>

            {/* Image List */}
            <div className="lg:col-span-2">
              {isLoadingImages ? (
                <div className="card p-8 text-center text-[var(--color-text-tertiary)]">
                  Loading images...
                </div>
              ) : images.length === 0 ? (
                <div className="card p-8 text-center text-[var(--color-text-tertiary)]">
                  <p className="mb-2">No homepage images yet.</p>
                  <p className="text-sm">Upload your first image to display on the homepage.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {images.map((image, index) => (
                    <ImageCard
                      key={image.id}
                      image={image}
                      onUpdate={handleImageUpdate}
                      onDelete={handleImageDelete}
                      onMoveUp={() => handleImageMove(image.id, "up")}
                      onMoveDown={() => handleImageMove(image.id, "down")}
                      isFirst={index === 0}
                      isLast={index === images.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Product Categories Section */}
        <section id="product-categories" className="mb-12 rounded-lg bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Product Categories</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Update category titles, descriptions, images, active status, and display order.
              </p>
            </div>
            {!showCategoryForm && !editingCategory && (
              <button
                onClick={() => setShowCategoryForm(true)}
                className="btn-primary text-sm"
              >
                Create Category
              </button>
            )}
          </div>

          {/* Category Form */}
          {(showCategoryForm || editingCategory) && (
            <div className="mb-6">
              <CategoryForm
                onSubmit={editingCategory ? handleCategoryUpdate : handleCategoryCreate}
                onCancel={() => {
                  setShowCategoryForm(false);
                  setEditingCategory(null);
                }}
                initialData={
                  editingCategory
                    ? {
                        id: editingCategory.id,
                        title: editingCategory.title,
                        description: editingCategory.description,
                        ctaLabel: editingCategory.ctaLabel,
                        mediaAssetUrl: editingCategory.mediaAsset.publicUrl,
                      }
                    : undefined
                }
                isEditing={!!editingCategory}
              />
            </div>
          )}

          {/* Category Table */}
          {isLoadingCategories ? (
            <div className="card p-8 text-center text-[var(--color-text-tertiary)]">
              Loading categories...
            </div>
          ) : (
            <CategoryTable
              categories={categories}
              onEdit={setEditingCategory}
              onDelete={handleCategoryDelete}
              onToggleActive={handleCategoryToggleActive}
              onMoveUp={(id) => handleCategoryMove(id, "up")}
              onMoveDown={(id) => handleCategoryMove(id, "down")}
            />
          )}
        </section>

        {/* Products Section */}
        <section id="products" className="rounded-lg bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Products</h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Manage product listings with images, titles, descriptions, reference prices, platforms, and display order.
              </p>
            </div>
            {!showProductForm && !editingProduct && (
              <button
                onClick={() => setShowProductForm(true)}
                className="btn-primary text-sm"
              >
                Create Product
              </button>
            )}
          </div>

          <div className="mb-6">
            <BulkProductUpload
              categories={categories.map((cat) => ({ id: cat.id, title: cat.title }))}
              onCreate={handleBulkProductCreate}
              onComplete={fetchProducts}
            />
          </div>

          {/* Product Form */}
          {(showProductForm || editingProduct) && (
            <div className="mb-6">
              <ProductForm
                categories={categories.map((cat) => ({ id: cat.id, title: cat.title }))}
                onSubmit={editingProduct ? handleProductUpdate : handleProductCreate}
                onCancel={() => {
                  setShowProductForm(false);
                  setEditingProduct(null);
                }}
                initialData={
                  editingProduct
                    ? {
                        id: editingProduct.id,
                        title: editingProduct.title,
                        description: editingProduct.description,
                        referencePrice: editingProduct.referencePrice,
                        platform: editingProduct.platform,
                        categoryId: editingProduct.categoryId,
                        mediaAssetUrl: editingProduct.mediaAsset.publicUrl,
                      }
                    : undefined
                }
                isEditing={!!editingProduct}
              />
            </div>
          )}

          {/* Product Table */}
          {isLoadingProducts ? (
            <div className="card p-8 text-center text-[var(--color-text-tertiary)]">
              Loading products...
            </div>
          ) : (
            <ProductTable
              products={products}
              onEdit={setEditingProduct}
              onDelete={handleProductDelete}
              onToggleActive={handleProductToggleActive}
              onMoveUp={(id) => handleProductMove(id, "up")}
              onMoveDown={(id) => handleProductMove(id, "down")}
            />
          )}
        </section>
      </div>
    </div>
  );
}
