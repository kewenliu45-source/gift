/**
 * CMS Domain Tests
 *
 * Tests for active filtering, sorting, and validation of CMS entities.
 */

import { describe, it, expect } from "vitest";
import {
  createProductCategorySchema,
  updateProductCategorySchema,
  createHomepageImageSchema,
  updateHomepageImageSchema,
  validateUploadFile,
  createStructuredError,
  VALIDATION_LIMITS,
} from "@/lib/validation";

// ─── Validation Schema Tests ──────────────────────────────────────────────────

describe("ProductCategory Validation", () => {
  describe("createProductCategorySchema", () => {
    it("accepts valid input", () => {
      const input = {
        title: "Plush Toys",
        description: "Cute stuffed animals and plushies.",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects missing title", () => {
      const input = {
        description: "Cute stuffed animals and plushies.",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
      if (!result.success) {
        // Zod returns "Required" for missing fields
        expect(result.error.issues[0].message).toBeTruthy();
      }
    });

    it("rejects missing description", () => {
      const input = {
        title: "Plush Toys",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
      if (!result.success) {
        // Zod returns "Required" for missing fields
        expect(result.error.issues[0].message).toBeTruthy();
      }
    });

    it("rejects title exceeding max length", () => {
      const input = {
        title: "A".repeat(81),
        description: "Valid description",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("80 characters");
      }
    });

    it("rejects description exceeding max length", () => {
      const input = {
        title: "Valid Title",
        description: "A".repeat(241),
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("240 characters");
      }
    });

    it("accepts title at max length", () => {
      const input = {
        title: "A".repeat(80),
        description: "Valid description",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("accepts description at max length", () => {
      const input = {
        title: "Valid Title",
        description: "A".repeat(240),
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects missing mediaAssetId", () => {
      const input = {
        title: "Valid Title",
        description: "Valid description",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("uses default values for optional fields", () => {
      const input = {
        title: "Plush Toys",
        description: "Cute stuffed animals.",
        mediaAssetId: "some-id",
      };
      const result = createProductCategorySchema.safeParse(input);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.ctaLabel).toBe("Ask on WeChat");
        expect(result.data.sortOrder).toBe(0);
        expect(result.data.isActive).toBe(true);
      }
    });
  });

  describe("updateProductCategorySchema", () => {
    it("accepts partial updates", () => {
      const input = { title: "New Title" };
      const result = updateProductCategorySchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects title exceeding max length in updates", () => {
      const input = { title: "A".repeat(81) };
      const result = updateProductCategorySchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});

describe("HomepageImage Validation", () => {
  describe("createHomepageImageSchema", () => {
    it("accepts valid input", () => {
      const input = {
        title: "Hero Banner",
        altText: "Gift display with plush toy",
        mediaAssetId: "some-id",
      };
      const result = createHomepageImageSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("rejects missing title", () => {
      const input = {
        altText: "Gift display",
        mediaAssetId: "some-id",
      };
      const result = createHomepageImageSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("rejects missing altText", () => {
      const input = {
        title: "Hero Banner",
        mediaAssetId: "some-id",
      };
      const result = createHomepageImageSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});

// ─── File Validation Tests ────────────────────────────────────────────────────

describe("File Upload Validation", () => {
  it("accepts JPEG files", () => {
    const result = validateUploadFile({
      mimeType: "image/jpeg",
      sizeBytes: 1024 * 1024,
    });
    expect(result).toBeNull();
  });

  it("accepts PNG files", () => {
    const result = validateUploadFile({
      mimeType: "image/png",
      sizeBytes: 1024 * 1024,
    });
    expect(result).toBeNull();
  });

  it("accepts WebP files", () => {
    const result = validateUploadFile({
      mimeType: "image/webp",
      sizeBytes: 1024 * 1024,
    });
    expect(result).toBeNull();
  });

  it("rejects GIF files", () => {
    const result = validateUploadFile({
      mimeType: "image/gif",
      sizeBytes: 1024 * 1024,
    });
    expect(result).not.toBeNull();
    expect(result!.error.code).toBe("UNSUPPORTED_FILE_TYPE");
  });

  it("rejects SVG files", () => {
    const result = validateUploadFile({
      mimeType: "image/svg+xml",
      sizeBytes: 1024 * 1024,
    });
    expect(result).not.toBeNull();
    expect(result!.error.code).toBe("UNSUPPORTED_FILE_TYPE");
  });

  it("rejects PDF files", () => {
    const result = validateUploadFile({
      mimeType: "application/pdf",
      sizeBytes: 1024 * 1024,
    });
    expect(result).not.toBeNull();
    expect(result!.error.code).toBe("UNSUPPORTED_FILE_TYPE");
  });

  it("accepts files at 5 MB limit", () => {
    const result = validateUploadFile({
      mimeType: "image/jpeg",
      sizeBytes: 5 * 1024 * 1024,
    });
    expect(result).toBeNull();
  });

  it("rejects files exceeding 5 MB limit", () => {
    const result = validateUploadFile({
      mimeType: "image/jpeg",
      sizeBytes: 5 * 1024 * 1024 + 1,
    });
    expect(result).not.toBeNull();
    expect(result!.error.code).toBe("UPLOAD_TOO_LARGE");
  });

  it("rejects files well over 5 MB limit", () => {
    const result = validateUploadFile({
      mimeType: "image/png",
      sizeBytes: 10 * 1024 * 1024,
    });
    expect(result).not.toBeNull();
    expect(result!.error.code).toBe("UPLOAD_TOO_LARGE");
  });
});

// ─── Error Structure Tests ────────────────────────────────────────────────────

describe("Structured Error", () => {
  it("creates error with code and message", () => {
    const error = createStructuredError("VALIDATION_ERROR", "Title is required.");
    expect(error).toEqual({
      error: {
        code: "VALIDATION_ERROR",
        message: "Title is required.",
      },
    });
  });

  it("creates error with fields", () => {
    const error = createStructuredError("VALIDATION_ERROR", "Invalid data.", {
      title: "Title is required.",
      description: "Description is too long.",
    });
    expect(error).toEqual({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data.",
        fields: {
          title: "Title is required.",
          description: "Description is too long.",
        },
      },
    });
  });

  it("supports all required error codes", () => {
    const codes = [
      "UNAUTHORIZED",
      "FORBIDDEN",
      "VALIDATION_ERROR",
      "NOT_FOUND",
      "UPLOAD_TOO_LARGE",
      "UNSUPPORTED_FILE_TYPE",
      "CONFLICT",
      "INTERNAL_ERROR",
    ] as const;

    for (const code of codes) {
      const error = createStructuredError(code, "Test message");
      expect(error.error.code).toBe(code);
    }
  });
});

// ─── Validation Limits Tests ──────────────────────────────────────────────────

describe("Validation Limits", () => {
  it("has correct product category title max length", () => {
    expect(VALIDATION_LIMITS.productCategory.titleMaxLength).toBe(80);
  });

  it("has correct product category description max length", () => {
    expect(VALIDATION_LIMITS.productCategory.descriptionMaxLength).toBe(240);
  });

  it("has correct max file size", () => {
    expect(VALIDATION_LIMITS.mediaUpload.maxFileSizeBytes).toBe(5 * 1024 * 1024);
  });

  it("has correct allowed mime types", () => {
    expect(VALIDATION_LIMITS.mediaUpload.allowedMimeTypes).toEqual([
      "image/jpeg",
      "image/png",
      "image/webp",
    ]);
  });
});
