/**
 * Media Upload Service
 *
 * Abstraction for image upload, validation, and storage.
 * Validates file type and size before processing.
 * Uses local filesystem for MVP with MediaAsset abstraction for production portability.
 *
 * Architecture: ARCH-MEDIA-001
 */

import { PrismaClient, Prisma } from "@prisma/client";
import { randomUUID } from "crypto";
import { writeFile, mkdir, unlink, stat } from "fs/promises";
import path from "path";
import {
  validateUploadFile,
  createStructuredError,
  VALIDATION_LIMITS,
  type StructuredError,
} from "@/lib/validation";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MediaUploadInput {
  filename: string;
  mimeType: string;
  sizeBytes: number;
  buffer: Buffer;
  altText?: string;
}

export interface MediaUploadResult {
  id: string;
  storageKey: string;
  publicUrl: string;
  altText: string;
  mimeType: string;
  width: number;
  height: number;
  sizeBytes: number;
}

export type MediaResult<T> =
  | { success: true; data: T }
  | { success: false; error: StructuredError };

// ─── Storage Configuration ────────────────────────────────────────────────────

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const PUBLIC_URL_PREFIX = "/uploads";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Generate a unique storage key for the uploaded file.
 */
function generateStorageKey(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  const id = randomUUID();
  return `${id}${ext}`;
}

/**
 * Get image dimensions from buffer (simplified for MVP).
 * In production, use sharp or similar library for accurate dimensions.
 */
function getImageDimensions(mimeType: string): { width: number; height: number } {
  // Default dimensions for MVP - production should parse actual image metadata
  return { width: 800, height: 600 };
}

/**
 * Ensure upload directory exists.
 */
async function ensureUploadDir(): Promise<void> {
  try {
    await stat(UPLOAD_DIR);
  } catch {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

// ─── Upload Function ──────────────────────────────────────────────────────────

/**
 * Upload a file after validation.
 * Validates file type and size, then stores locally.
 * Creates a MediaAsset record in the database.
 */
export async function uploadMedia(
  prisma: PrismaClient,
  input: MediaUploadInput
): Promise<MediaResult<MediaUploadResult>> {
  // Validate file type and size
  const validationError = validateUploadFile({
    mimeType: input.mimeType,
    sizeBytes: input.sizeBytes,
  });

  if (validationError) {
    return { success: false, error: validationError };
  }

  // Generate storage key and ensure directory exists
  const storageKey = generateStorageKey(input.filename);
  await ensureUploadDir();

  // Write file to disk
  const filePath = path.join(UPLOAD_DIR, storageKey);
  try {
    await writeFile(filePath, input.buffer);
  } catch {
    return {
      success: false,
      error: createStructuredError("INTERNAL_ERROR", "Failed to save uploaded file."),
    };
  }

  // Get image dimensions
  const dimensions = getImageDimensions(input.mimeType);

  // Create database record
  try {
    const mediaAsset = await prisma.mediaAsset.create({
      data: {
        storageKey,
        publicUrl: `${PUBLIC_URL_PREFIX}/${storageKey}`,
        altText: input.altText || input.filename.replace(/\.[^/.]+$/, ""),
        mimeType: input.mimeType,
        width: dimensions.width,
        height: dimensions.height,
        sizeBytes: input.sizeBytes,
      },
    });

    return {
      success: true,
      data: {
        id: mediaAsset.id,
        storageKey: mediaAsset.storageKey,
        publicUrl: mediaAsset.publicUrl,
        altText: mediaAsset.altText,
        mimeType: mediaAsset.mimeType,
        width: mediaAsset.width,
        height: mediaAsset.height,
        sizeBytes: mediaAsset.sizeBytes,
      },
    };
  } catch {
    // Clean up file if database insert fails
    try {
      await unlink(filePath);
    } catch {
      // Ignore cleanup errors
    }
    return {
      success: false,
      error: createStructuredError("INTERNAL_ERROR", "Failed to save media record."),
    };
  }
}

/**
 * Delete a media asset and its file.
 * Returns error if the media is still referenced by homepage images or categories.
 */
export async function deleteMedia(
  prisma: PrismaClient,
  id: string
): Promise<MediaResult<void>> {
  try {
    // Check if media is still referenced
    const asset = await prisma.mediaAsset.findUnique({
      where: { id },
      include: {
        homepageImages: { select: { id: true } },
        productCategories: { select: { id: true } },
      },
    });

    if (!asset) {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Media asset not found."),
      };
    }

    const isReferenced =
      asset.homepageImages.length > 0 || asset.productCategories.length > 0;

    if (isReferenced) {
      return {
        success: false,
        error: createStructuredError(
          "CONFLICT",
          "Cannot delete media that is still in use by homepage images or product categories."
        ),
      };
    }

    // Delete from database
    await prisma.mediaAsset.delete({ where: { id } });

    // Delete file from disk (best effort)
    const filePath = path.join(UPLOAD_DIR, asset.storageKey);
    try {
      await unlink(filePath);
    } catch {
      // File may already be missing
    }

    return { success: true, data: undefined };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return {
        success: false,
        error: createStructuredError("NOT_FOUND", "Media asset not found."),
      };
    }
    throw err;
  }
}

/**
 * Get a media asset by ID.
 */
export async function getMediaById(
  prisma: PrismaClient,
  id: string
): Promise<MediaResult<MediaUploadResult>> {
  const asset = await prisma.mediaAsset.findUnique({ where: { id } });

  if (!asset) {
    return {
      success: false,
      error: createStructuredError("NOT_FOUND", "Media asset not found."),
    };
  }

  return {
    success: true,
    data: {
      id: asset.id,
      storageKey: asset.storageKey,
      publicUrl: asset.publicUrl,
      altText: asset.altText,
      mimeType: asset.mimeType,
      width: asset.width,
      height: asset.height,
      sizeBytes: asset.sizeBytes,
    },
  };
}

/**
 * List all media assets.
 */
export async function listMedia(prisma: PrismaClient) {
  return prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
  });
}
