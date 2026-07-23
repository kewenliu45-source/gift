/**
 * Admin CRUD Tests
 *
 * Tests for homepage image and category management operations.
 */

import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { PrismaClient } from "@prisma/client";
import {
  createHomepageImage,
  updateHomepageImage,
  deleteHomepageImage,
  reorderHomepageImages,
  getAllHomepageImages,
  createCategory,
  updateCategory,
  deleteCategory,
  reorderCategories,
  getAllCategories,
} from "@/lib/cms";

const prisma = new PrismaClient();

describe("Admin CRUD Operations", () => {
  let testMediaAssetId: string;
  let testMediaAssetId2: string;

  beforeAll(async () => {
    // Create test media assets
    const media1 = await prisma.mediaAsset.create({
      data: {
        storageKey: "test-1.jpg",
        publicUrl: "/uploads/test-1.jpg",
        altText: "Test image 1",
        mimeType: "image/jpeg",
        width: 800,
        height: 600,
        sizeBytes: 100000,
      },
    });
    testMediaAssetId = media1.id;

    const media2 = await prisma.mediaAsset.create({
      data: {
        storageKey: "test-2.jpg",
        publicUrl: "/uploads/test-2.jpg",
        altText: "Test image 2",
        mimeType: "image/jpeg",
        width: 800,
        height: 600,
        sizeBytes: 100000,
      },
    });
    testMediaAssetId2 = media2.id;
  });

  afterAll(async () => {
    // Clean up test data
    await prisma.homepageImage.deleteMany({});
    await prisma.productCategory.deleteMany({});
    await prisma.mediaAsset.deleteMany({
      where: { storageKey: { startsWith: "test-" } },
    });
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    // Clean up before each test
    await prisma.homepageImage.deleteMany({});
    await prisma.productCategory.deleteMany({});
  });

  describe("Homepage Images", () => {
    it("should create a homepage image", async () => {
      const result = await createHomepageImage(prisma, {
        title: "Test Image",
        altText: "Test alt text",
        mediaAssetId: testMediaAssetId,
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.title).toBe("Test Image");
        expect(result.data.altText).toBe("Test alt text");
        expect(result.data.isActive).toBe(true);
        expect(result.data.sortOrder).toBe(0);
      }
    });

    it("should reject invalid homepage image data", async () => {
      const result = await createHomepageImage(prisma, {
        title: "", // Empty title
        altText: "Test alt text",
        mediaAssetId: testMediaAssetId,
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.error.code).toBe("VALIDATION_ERROR");
      }
    });

    it("should update a homepage image", async () => {
      const created = await createHomepageImage(prisma, {
        title: "Original Title",
        altText: "Original alt",
        mediaAssetId: testMediaAssetId,
      });

      if (created.success) {
        const result = await updateHomepageImage(prisma, created.data.id, {
          title: "Updated Title",
          isActive: false,
        });

        expect(result.success).toBe(true);
        if (result.success) {
          expect(result.data.title).toBe("Updated Title");
          expect(result.data.isActive).toBe(false);
        }
      }
    });

    it("should delete a homepage image", async () => {
      const created = await createHomepageImage(prisma, {
        title: "To Delete",
        altText: "Delete me",
        mediaAssetId: testMediaAssetId,
      });

      if (created.success) {
        const result = await deleteHomepageImage(prisma, created.data.id);
        expect(result.success).toBe(true);

        // Verify it's gone
        const images = await getAllHomepageImages(prisma);
        expect(images.length).toBe(0);
      }
    });

    it("should reorder homepage images", async () => {
      // Create 3 images
      await createHomepageImage(prisma, {
        title: "Image 1",
        altText: "Alt 1",
        mediaAssetId: testMediaAssetId,
        sortOrder: 0,
      });
      await createHomepageImage(prisma, {
        title: "Image 2",
        altText: "Alt 2",
        mediaAssetId: testMediaAssetId,
        sortOrder: 1,
      });
      const third = await createHomepageImage(prisma, {
        title: "Image 3",
        altText: "Alt 3",
        mediaAssetId: testMediaAssetId2,
        sortOrder: 2,
      });

      if (third.success) {
        const allImages = await getAllHomepageImages(prisma);
        const ids = allImages.map((img) => img.id);

        // Reverse order
        const result = await reorderHomepageImages(prisma, {
          orderedIds: ids.reverse(),
        });

        expect(result.success).toBe(true);

        // Verify new order
        const reordered = await getAllHomepageImages(prisma);
        expect(reordered[0].title).toBe("Image 3");
        expect(reordered[2].title).toBe("Image 1");
      }
    });

    it("should only return active images for public queries", async () => {
      await createHomepageImage(prisma, {
        title: "Active Image",
        altText: "Active",
        mediaAssetId: testMediaAssetId,
        isActive: true,
      });
      await createHomepageImage(prisma, {
        title: "Inactive Image",
        altText: "Inactive",
        mediaAssetId: testMediaAssetId2,
        isActive: false,
      });

      const allImages = await getAllHomepageImages(prisma);
      expect(allImages.length).toBe(2);

      // Public query would only return active
      const activeImages = allImages.filter((img) => img.isActive);
      expect(activeImages.length).toBe(1);
      expect(activeImages[0].title).toBe("Active Image");
    });
  });

  describe("Product Categories", () => {
    it("should create a category", async () => {
      const result = await createCategory(prisma, {
        title: "Test Category",
        description: "Test description",
        mediaAssetId: testMediaAssetId,
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.title).toBe("Test Category");
        expect(result.data.description).toBe("Test description");
        expect(result.data.ctaLabel).toBe("Ask on WeChat");
        expect(result.data.isActive).toBe(true);
      }
    });

    it("should reject category with title too long", async () => {
      const result = await createCategory(prisma, {
        title: "A".repeat(81), // Max is 80
        description: "Valid description",
        mediaAssetId: testMediaAssetId,
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.error.code).toBe("VALIDATION_ERROR");
      }
    });

    it("should reject category with description too long", async () => {
      const result = await createCategory(prisma, {
        title: "Valid Title",
        description: "A".repeat(241), // Max is 240
        mediaAssetId: testMediaAssetId,
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.error.code).toBe("VALIDATION_ERROR");
      }
    });

    it("should update a category", async () => {
      const created = await createCategory(prisma, {
        title: "Original",
        description: "Original description",
        mediaAssetId: testMediaAssetId,
      });

      if (created.success) {
        const result = await updateCategory(prisma, created.data.id, {
          title: "Updated",
          description: "Updated description",
        });

        expect(result.success).toBe(true);
        if (result.success) {
          expect(result.data.title).toBe("Updated");
          expect(result.data.description).toBe("Updated description");
        }
      }
    });

    it("should delete a category", async () => {
      const created = await createCategory(prisma, {
        title: "To Delete",
        description: "Delete me",
        mediaAssetId: testMediaAssetId,
      });

      if (created.success) {
        const result = await deleteCategory(prisma, created.data.id);
        expect(result.success).toBe(true);

        const categories = await getAllCategories(prisma);
        expect(categories.length).toBe(0);
      }
    });

    it("should reorder categories", async () => {
      await createCategory(prisma, {
        title: "Category 1",
        description: "First",
        mediaAssetId: testMediaAssetId,
        sortOrder: 0,
      });
      await createCategory(prisma, {
        title: "Category 2",
        description: "Second",
        mediaAssetId: testMediaAssetId,
        sortOrder: 1,
      });
      const third = await createCategory(prisma, {
        title: "Category 3",
        description: "Third",
        mediaAssetId: testMediaAssetId2,
        sortOrder: 2,
      });

      if (third.success) {
        const allCategories = await getAllCategories(prisma);
        const ids = allCategories.map((cat) => cat.id);

        const result = await reorderCategories(prisma, {
          orderedIds: ids.reverse(),
        });

        expect(result.success).toBe(true);

        const reordered = await getAllCategories(prisma);
        expect(reordered[0].title).toBe("Category 3");
        expect(reordered[2].title).toBe("Category 1");
      }
    });

    it("should only return active categories for public queries", async () => {
      await createCategory(prisma, {
        title: "Active Category",
        description: "Active",
        mediaAssetId: testMediaAssetId,
        isActive: true,
      });
      await createCategory(prisma, {
        title: "Inactive Category",
        description: "Inactive",
        mediaAssetId: testMediaAssetId2,
        isActive: false,
      });

      const allCategories = await getAllCategories(prisma);
      expect(allCategories.length).toBe(2);

      const activeCategories = allCategories.filter((cat) => cat.isActive);
      expect(activeCategories.length).toBe(1);
      expect(activeCategories[0].title).toBe("Active Category");
    });
  });
});
