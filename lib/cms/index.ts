/**
 * CMS Domain Functions
 *
 * Business logic for homepage images and product categories.
 * These functions enforce active filtering, sorting, and validation rules.
 *
 * Architecture: ARCH-CMS-001
 * Public queries only return isActive=true records sorted by sortOrder.
 */

import { PrismaClient, Prisma } from "@prisma/client";
import {
  createProductCategorySchema,
  updateProductCategorySchema,
  createHomepageImageSchema,
  updateHomepageImageSchema,
  createProductSchema,
  updateProductSchema,
  reorderSchema,
  createStructuredError,
  type StructuredError,
  type CreateProductCategoryInput,
  type UpdateProductCategoryInput,
  type CreateHomepageImageInput,
  type UpdateHomepageImageInput,
  type CreateProductInput,
  type UpdateProductInput,
  type ReorderInput,
} from "@/lib/validation";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PublicCategory {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  imageUrl: string | null;
  altText: string;
  sortOrder: number;
}

export interface PublicHomepageImage {
  id: string;
  title: string;
  imageUrl: string | null;
  altText: string;
  sortOrder: number;
}

export interface PublicProduct {
  id: string;
  title: string;
  description: string;
  referencePrice: string;
  platform: string;
  imageUrl: string | null;
  altText: string;
  categoryId: string;
  categoryName: string;
  sortOrder: number;
}

export type CmsResult<T> =
  | { success: true; data: T }
  | { success: false; error: StructuredError };

// ─── Public Read Functions ────────────────────────────────────────────────────

/**
 * Get active product categories for public display.
 * Returns only isActive=true records sorted by sortOrder ascending.
 */
export async function getActiveCategories(
  prisma: PrismaClient
): Promise<PublicCategory[]> {
  const categories = await prisma.productCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: {
        select: {
          publicUrl: true,
          altText: true,
        },
      },
    },
  });

  return categories.map((cat) => ({
    id: cat.id,
    title: cat.title,
    description: cat.description,
    ctaLabel: cat.ctaLabel,
    imageUrl: cat.mediaAsset?.publicUrl ?? null,
    altText: cat.mediaAsset?.altText ?? cat.title,
    sortOrder: cat.sortOrder,
  }));
}

/**
 * Get active homepage images for public display.
 * Returns only isActive=true records sorted by sortOrder ascending.
 */
export async function getActiveHomepageImages(
  prisma: PrismaClient
): Promise<PublicHomepageImage[]> {
  const images = await prisma.homepageImage.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: {
        select: {
          publicUrl: true,
          altText: true,
        },
      },
    },
  });

  return images.map((img) => ({
    id: img.id,
    title: img.title,
    imageUrl: img.mediaAsset?.publicUrl ?? null,
    altText: img.altText || img.mediaAsset?.altText || img.title,
    sortOrder: img.sortOrder,
  }));
}

// ─── Admin Category Functions ─────────────────────────────────────────────────

/**
 * Get all product categories (including inactive) for admin management.
 */
export async function getAllCategories(prisma: PrismaClient) {
  return prisma.productCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: true,
    },
  });
}

/**
 * Create a new product category with validation.
 */
export async function createCategory(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.productCategory.create>>>> {
  const parsed = createProductCategorySchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid category data.", fields),
    };
  }

  try {
    const category = await prisma.productCategory.create({
      data: parsed.data,
      include: { mediaAsset: true },
    });
    return { success: true, data: category };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Referenced media asset not found."),
      };
    }
    throw err;
  }
}

/**
 * Update an existing product category with validation.
 */
export async function updateCategory(
  prisma: PrismaClient,
  id: string,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.productCategory.update>>>> {
  const parsed = updateProductCategorySchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid category data.", fields),
    };
  }

  try {
    const category = await prisma.productCategory.update({
      where: { id },
      data: parsed.data,
      include: { mediaAsset: true },
    });
    return { success: true, data: category };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Category not found."),
        };
      }
      if (err.code === "P2003") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Referenced media asset not found."),
        };
      }
    }
    throw err;
  }
}

/**
 * Delete a product category.
 */
export async function deleteCategory(
  prisma: PrismaClient,
  id: string
): Promise<CmsResult<void>> {
  try {
    await prisma.productCategory.delete({ where: { id } });
    return { success: true, data: undefined };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Category not found."),
      };
    }
    throw err;
  }
}

/**
 * Reorder product categories.
 * Accepts an ordered list of category IDs and updates sortOrder accordingly.
 */
export async function reorderCategories(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<void>> {
  const parsed = reorderSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid reorder data.", {
        orderedIds: parsed.error.issues[0]?.message || "Invalid IDs.",
      }),
    };
  }

  const { orderedIds } = parsed.data;

  // Verify all IDs exist
  const existing = await prisma.productCategory.findMany({
    where: { id: { in: orderedIds } },
    select: { id: true },
  });

  if (existing.length !== orderedIds.length) {
    return {
      success: false,
      error: createStructuredError("NOT_FOUND", "One or more categories not found."),
    };
  }

  // Update sort orders in a transaction
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.productCategory.update({
        where: { id },
        data: { sortOrder: index },
      })
    )
  );

  return { success: true, data: undefined };
}

// ─── Admin Homepage Image Functions ───────────────────────────────────────────

/**
 * Get all homepage images (including inactive) for admin management.
 */
export async function getAllHomepageImages(prisma: PrismaClient) {
  return prisma.homepageImage.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: true,
    },
  });
}

/**
 * Create a new homepage image with validation.
 */
export async function createHomepageImage(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.homepageImage.create>>>> {
  const parsed = createHomepageImageSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid homepage image data.", fields),
    };
  }

  try {
    const image = await prisma.homepageImage.create({
      data: parsed.data,
      include: { mediaAsset: true },
    });
    return { success: true, data: image };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Referenced media asset not found."),
      };
    }
    throw err;
  }
}

/**
 * Update an existing homepage image with validation.
 */
export async function updateHomepageImage(
  prisma: PrismaClient,
  id: string,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.homepageImage.update>>>> {
  const parsed = updateHomepageImageSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid homepage image data.", fields),
    };
  }

  try {
    const image = await prisma.homepageImage.update({
      where: { id },
      data: parsed.data,
      include: { mediaAsset: true },
    });
    return { success: true, data: image };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Homepage image not found."),
        };
      }
      if (err.code === "P2003") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Referenced media asset not found."),
        };
      }
    }
    throw err;
  }
}

/**
 * Delete a homepage image.
 */
export async function deleteHomepageImage(
  prisma: PrismaClient,
  id: string
): Promise<CmsResult<void>> {
  try {
    await prisma.homepageImage.delete({ where: { id } });
    return { success: true, data: undefined };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Homepage image not found."),
      };
    }
    throw err;
  }
}

/**
 * Reorder homepage images.
 */
export async function reorderHomepageImages(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<void>> {
  const parsed = reorderSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid reorder data.", {
        orderedIds: parsed.error.issues[0]?.message || "Invalid IDs.",
      }),
    };
  }

  const { orderedIds } = parsed.data;

  const existing = await prisma.homepageImage.findMany({
    where: { id: { in: orderedIds } },
    select: { id: true },
  });

  if (existing.length !== orderedIds.length) {
    return {
      success: false,
      error: createStructuredError("NOT_FOUND", "One or more homepage images not found."),
    };
  }

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.homepageImage.update({
        where: { id },
        data: { sortOrder: index },
      })
    )
  );

  return { success: true, data: undefined };
}

// ─── Public Product Functions ─────────────────────────────────────────────────

/**
 * Get active products for public display.
 * Returns only isActive=true records sorted by sortOrder ascending.
 */
export async function getActiveProducts(
  prisma: PrismaClient
): Promise<PublicProduct[]> {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: {
        select: {
          publicUrl: true,
          altText: true,
        },
      },
      category: {
        select: {
          title: true,
        },
      },
    },
  });

  return products.map((prod) => ({
    id: prod.id,
    title: prod.title,
    description: prod.description,
    referencePrice: prod.referencePrice,
    platform: prod.platform,
    imageUrl: prod.mediaAsset?.publicUrl ?? null,
    altText: prod.mediaAsset?.altText ?? prod.title,
    categoryId: prod.categoryId,
    categoryName: prod.category?.title ?? "Uncategorized",
    sortOrder: prod.sortOrder,
  }));
}

/**
 * Get active products grouped by category for public display.
 */
export async function getActiveProductsByCategory(
  prisma: PrismaClient
): Promise<Map<string, PublicProduct[]>> {
  const products = await getActiveProducts(prisma);
  const grouped = new Map<string, PublicProduct[]>();

  for (const product of products) {
    const existing = grouped.get(product.categoryId) || [];
    existing.push(product);
    grouped.set(product.categoryId, existing);
  }

  return grouped;
}

/**
 * Get featured/popular products for homepage display.
 * Returns the first N active products sorted by sortOrder.
 */
export async function getFeaturedProducts(
  prisma: PrismaClient,
  limit: number = 8
): Promise<PublicProduct[]> {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    take: limit,
    include: {
      mediaAsset: {
        select: {
          publicUrl: true,
          altText: true,
        },
      },
      category: {
        select: {
          title: true,
        },
      },
    },
  });

  return products.map((prod) => ({
    id: prod.id,
    title: prod.title,
    description: prod.description,
    referencePrice: prod.referencePrice,
    platform: prod.platform,
    imageUrl: prod.mediaAsset?.publicUrl ?? null,
    altText: prod.mediaAsset?.altText ?? prod.title,
    categoryId: prod.categoryId,
    categoryName: prod.category?.title ?? "Uncategorized",
    sortOrder: prod.sortOrder,
  }));
}

// ─── Admin Product Functions ──────────────────────────────────────────────────

/**
 * Get all products (including inactive) for admin management.
 */
export async function getAllProducts(prisma: PrismaClient) {
  return prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: true,
      category: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  });
}

/**
 * Get products by category (including inactive) for admin management.
 */
export async function getProductsByCategory(
  prisma: PrismaClient,
  categoryId: string
) {
  return prisma.product.findMany({
    where: { categoryId },
    orderBy: { sortOrder: "asc" },
    include: {
      mediaAsset: true,
    },
  });
}

/**
 * Create a new product with validation.
 */
export async function createProduct(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.product.create>>>> {
  const parsed = createProductSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid product data.", fields),
    };
  }

  try {
    const product = await prisma.product.create({
      data: parsed.data,
      include: { mediaAsset: true, category: true },
    });
    return { success: true, data: product };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2003") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Referenced category or media asset not found."),
        };
      }
    }
    throw err;
  }
}

/**
 * Update an existing product with validation.
 */
export async function updateProduct(
  prisma: PrismaClient,
  id: string,
  input: unknown
): Promise<CmsResult<Awaited<ReturnType<typeof prisma.product.update>>>> {
  const parsed = updateProductSchema.safeParse(input);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "root";
      fields[key] = issue.message;
    }
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid product data.", fields),
    };
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data: parsed.data,
      include: { mediaAsset: true, category: true },
    });
    return { success: true, data: product };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Product not found."),
        };
      }
      if (err.code === "P2003") {
        return {
          success: false,
          error: createStructuredError("NOT_FOUND", "Referenced category or media asset not found."),
        };
      }
    }
    throw err;
  }
}

/**
 * Delete a product.
 */
export async function deleteProduct(
  prisma: PrismaClient,
  id: string
): Promise<CmsResult<void>> {
  try {
    await prisma.product.delete({ where: { id } });
    return { success: true, data: undefined };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Product not found."),
      };
    }
    throw err;
  }
}

/**
 * Reorder products.
 */
export async function reorderProducts(
  prisma: PrismaClient,
  input: unknown
): Promise<CmsResult<void>> {
  const parsed = reorderSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: createStructuredError("VALIDATION_ERROR", "Invalid reorder data.", {
        orderedIds: parsed.error.issues[0]?.message || "Invalid IDs.",
      }),
    };
  }

  const { orderedIds } = parsed.data;

  const existing = await prisma.product.findMany({
    where: { id: { in: orderedIds } },
    select: { id: true },
  });

  if (existing.length !== orderedIds.length) {
    return {
      success: false,
      error: createStructuredError("NOT_FOUND", "One or more products not found."),
    };
  }

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.product.update({
        where: { id },
        data: { sortOrder: index },
      })
    )
  );

  return { success: true, data: undefined };
}
