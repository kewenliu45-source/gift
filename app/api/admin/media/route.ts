/**
 * Admin Media Upload Endpoint
 *
 * POST /api/admin/media
 * Accepts image uploads (jpeg, png, webp) up to 5 MB.
 * Creates MediaAsset record and stores file locally for MVP.
 *
 * Architecture: ARCH-API-101
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { uploadMedia, listMedia } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

/**
 * POST /api/admin/media
 * Upload a new image file.
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const altText = formData.get("altText") as string | null;

    if (!file) {
      return NextResponse.json(
        createStructuredError("VALIDATION_ERROR", "No file provided."),
        { status: 400 }
      );
    }

    // Convert File to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    const result = await uploadMedia(prisma, {
      filename: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
      buffer,
      altText: altText || undefined,
    });

    if (!result.success) {
      const status =
        result.error.error.code === "UPLOAD_TOO_LARGE" ||
        result.error.error.code === "UNSUPPORTED_FILE_TYPE"
          ? 400
          : result.error.error.code === "INTERNAL_ERROR"
            ? 500
            : 400;
      return NextResponse.json(result.error, { status });
    }

    return NextResponse.json(result.data, { status: 201 });
  } catch (error) {
    console.error("Media upload error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * GET /api/admin/media
 * List all media assets.
 */
export async function GET() {
  try {
    const media = await listMedia(prisma);
    return NextResponse.json(media);
  } catch (error) {
    console.error("Media list error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
