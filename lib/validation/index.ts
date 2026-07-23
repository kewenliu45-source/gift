/**
 * Validation Schemas
 *
 * Shared Zod schemas for CMS domain validation.
 * Used by both admin API endpoints and service functions.
 */

import { z } from "zod";

// ─── Constants ────────────────────────────────────────────────────────────────

export const VALIDATION_LIMITS = {
  productCategory: {
    titleMaxLength: 80,
    descriptionMaxLength: 240,
  },
  product: {
    titleMaxLength: 120,
    descriptionMaxLength: 300,
    referencePriceMaxLength: 50,
    platformMaxLength: 60,
  },
  homepageImage: {
    titleMaxLength: 120,
    altTextMaxLength: 200,
  },
  mediaUpload: {
    maxFileSizeBytes: 5 * 1024 * 1024, // 5 MB
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"] as const,
  },
} as const;

// ─── Error Codes ──────────────────────────────────────────────────────────────

export type ErrorCode =
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "UPLOAD_TOO_LARGE"
  | "UNSUPPORTED_FILE_TYPE"
  | "CONFLICT"
  | "INTERNAL_ERROR";

export interface StructuredError {
  error: {
    code: ErrorCode;
    message: string;
    fields?: Record<string, string>;
  };
}

export function createStructuredError(
  code: ErrorCode,
  message: string,
  fields?: Record<string, string>
): StructuredError {
  return {
    error: {
      code,
      message,
      fields,
    },
  };
}

// ─── Product Category Schemas ─────────────────────────────────────────────────

export const createProductCategorySchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.productCategory.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.productCategory.titleMaxLength} characters or less.`
    ),
  description: z
    .string()
    .min(1, "Description is required.")
    .max(
      VALIDATION_LIMITS.productCategory.descriptionMaxLength,
      `Description must be ${VALIDATION_LIMITS.productCategory.descriptionMaxLength} characters or less.`
    ),
  ctaLabel: z.string().optional().default("Ask on WeChat"),
  mediaAssetId: z.string().min(1, "Media asset is required."),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updateProductCategorySchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.productCategory.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.productCategory.titleMaxLength} characters or less.`
    )
    .optional(),
  description: z
    .string()
    .min(1, "Description is required.")
    .max(
      VALIDATION_LIMITS.productCategory.descriptionMaxLength,
      `Description must be ${VALIDATION_LIMITS.productCategory.descriptionMaxLength} characters or less.`
    )
    .optional(),
  ctaLabel: z.string().optional(),
  mediaAssetId: z.string().min(1, "Media asset is required.").optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export type CreateProductCategoryInput = z.infer<typeof createProductCategorySchema>;
export type UpdateProductCategoryInput = z.infer<typeof updateProductCategorySchema>;

// ─── Homepage Image Schemas ───────────────────────────────────────────────────

export const createHomepageImageSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.homepageImage.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.homepageImage.titleMaxLength} characters or less.`
    ),
  altText: z
    .string()
    .min(1, "Alt text is required.")
    .max(
      VALIDATION_LIMITS.homepageImage.altTextMaxLength,
      `Alt text must be ${VALIDATION_LIMITS.homepageImage.altTextMaxLength} characters or less.`
    ),
  mediaAssetId: z.string().min(1, "Media asset is required."),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updateHomepageImageSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.homepageImage.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.homepageImage.titleMaxLength} characters or less.`
    )
    .optional(),
  altText: z
    .string()
    .min(1, "Alt text is required.")
    .max(
      VALIDATION_LIMITS.homepageImage.altTextMaxLength,
      `Alt text must be ${VALIDATION_LIMITS.homepageImage.altTextMaxLength} characters or less.`
    )
    .optional(),
  mediaAssetId: z.string().min(1, "Media asset is required.").optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export type CreateHomepageImageInput = z.infer<typeof createHomepageImageSchema>;
export type UpdateHomepageImageInput = z.infer<typeof updateHomepageImageSchema>;

// ─── Product Schemas ──────────────────────────────────────────────────────────

export const createProductSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.product.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.product.titleMaxLength} characters or less.`
    ),
  description: z
    .string()
    .min(1, "Description is required.")
    .max(
      VALIDATION_LIMITS.product.descriptionMaxLength,
      `Description must be ${VALIDATION_LIMITS.product.descriptionMaxLength} characters or less.`
    ),
  referencePrice: z
    .string()
    .max(
      VALIDATION_LIMITS.product.referencePriceMaxLength,
      `Reference price must be ${VALIDATION_LIMITS.product.referencePriceMaxLength} characters or less.`
    )
    .optional()
    .default(""),
  platform: z
    .string()
    .max(
      VALIDATION_LIMITS.product.platformMaxLength,
      `Platform must be ${VALIDATION_LIMITS.product.platformMaxLength} characters or less.`
    )
    .optional()
    .default(""),
  categoryId: z.string().min(1, "Category is required."),
  mediaAssetId: z.string().min(1, "Media asset is required."),
  sortOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updateProductSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(
      VALIDATION_LIMITS.product.titleMaxLength,
      `Title must be ${VALIDATION_LIMITS.product.titleMaxLength} characters or less.`
    )
    .optional(),
  description: z
    .string()
    .min(1, "Description is required.")
    .max(
      VALIDATION_LIMITS.product.descriptionMaxLength,
      `Description must be ${VALIDATION_LIMITS.product.descriptionMaxLength} characters or less.`
    )
    .optional(),
  referencePrice: z
    .string()
    .max(
      VALIDATION_LIMITS.product.referencePriceMaxLength,
      `Reference price must be ${VALIDATION_LIMITS.product.referencePriceMaxLength} characters or less.`
    )
    .optional(),
  platform: z
    .string()
    .max(
      VALIDATION_LIMITS.product.platformMaxLength,
      `Platform must be ${VALIDATION_LIMITS.product.platformMaxLength} characters or less.`
    )
    .optional(),
  categoryId: z.string().min(1, "Category is required.").optional(),
  mediaAssetId: z.string().min(1, "Media asset is required.").optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

// ─── Reorder Schema ──────────────────────────────────────────────────────────

export const reorderSchema = z.object({
  orderedIds: z.array(z.string().min(1)).min(1, "At least one ID is required."),
});

export type ReorderInput = z.infer<typeof reorderSchema>;

// ─── File Validation ──────────────────────────────────────────────────────────

export function validateUploadFile(file: {
  mimeType: string;
  sizeBytes: number;
}): StructuredError | null {
  const { allowedMimeTypes, maxFileSizeBytes } = VALIDATION_LIMITS.mediaUpload;

  if (!allowedMimeTypes.includes(file.mimeType as (typeof allowedMimeTypes)[number])) {
    return createStructuredError(
      "UNSUPPORTED_FILE_TYPE",
      `File type "${file.mimeType}" is not supported. Allowed types: ${allowedMimeTypes.join(", ")}.`
    );
  }

  if (file.sizeBytes > maxFileSizeBytes) {
    return createStructuredError(
      "UPLOAD_TOO_LARGE",
      `File size ${(file.sizeBytes / 1024 / 1024).toFixed(1)} MB exceeds the ${maxFileSizeBytes / 1024 / 1024} MB limit.`
    );
  }

  return null;
}
