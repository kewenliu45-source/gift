/**
 * Admin Categories Endpoints
 *
 * GET /api/admin/categories - List all categories
 * POST /api/admin/categories - Create new category
 *
 * Architecture: ARCH-API-301, ARCH-API-302
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { getAllCategories, createCategory } from "@/lib/cms";
import { uploadMedia } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

/**
 * GET /api/admin/categories
 * List all categories (including inactive).
 */
export async function GET() {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const categories = await getAllCategories(prisma);
    return NextResponse.json(categories);
  } catch (error) {
    console.error("List categories error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * POST /api/admin/categories
 * Create a new category.
 * Accepts multipart/form-data with file upload.
 */
export async function POST(request: NextRequest) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const ctaLabel = (formData.get("ctaLabel") as string) || "Ask on WeChat";
    const sortOrder = formData.get("sortOrder") ? parseInt(formData.get("sortOrder") as string, 10) : 0;
    const isActive = formData.get("isActive") !== "false";

    // Upload file first if provided
    let mediaAssetId = formData.get("mediaAssetId") as string | null;

    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const uploadResult = await uploadMedia(prisma, {
        filename: file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        buffer,
        altText: title || undefined,
      });

      if (!uploadResult.success) {
        return NextResponse.json(uploadResult.error, { status: 400 });
      }

      mediaAssetId = uploadResult.data.id;
    }

    if (!mediaAssetId) {
      return NextResponse.json(
        createStructuredError("VALIDATION_ERROR", "Either a file or mediaAssetId is required.", {
          file: "Please upload an image or provide a media asset ID.",
        }),
        { status: 400 }
      );
    }

    // Create category
    const result = await createCategory(prisma, {
      title,
      description,
      ctaLabel,
      mediaAssetId,
      sortOrder,
      isActive,
    });

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json(result.data, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
