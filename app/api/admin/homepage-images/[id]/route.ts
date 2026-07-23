/**
 * Admin Homepage Image Single Item Endpoints
 *
 * GET /api/admin/homepage-images/:id - Get single image
 * PATCH /api/admin/homepage-images/:id - Update image
 * DELETE /api/admin/homepage-images/:id - Delete image
 *
 * Architecture: ARCH-API-203
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { updateHomepageImage, deleteHomepageImage } from "@/lib/cms";
import { uploadMedia } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/admin/homepage-images/:id
 * Update an existing homepage image.
 */
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const { id } = await params;
    const formData = await request.formData();

    const updateData: Record<string, unknown> = {};

    // Handle file upload if provided
    const file = formData.get("file") as File | null;
    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const altText = formData.get("altText") as string | null;
      const uploadResult = await uploadMedia(prisma, {
        filename: file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        buffer,
        altText: altText || undefined,
      });

      if (!uploadResult.success) {
        return NextResponse.json(uploadResult.error, { status: 400 });
      }

      updateData.mediaAssetId = uploadResult.data.id;
    }

    // Handle other fields
    const title = formData.get("title");
    if (title !== null && title !== undefined) {
      updateData.title = title as string;
    }

    const altText = formData.get("altText");
    if (altText !== null && altText !== undefined && !file) {
      updateData.altText = altText as string;
    }

    const sortOrder = formData.get("sortOrder");
    if (sortOrder !== null && sortOrder !== undefined) {
      updateData.sortOrder = parseInt(sortOrder as string, 10);
    }

    const isActive = formData.get("isActive");
    if (isActive !== null && isActive !== undefined) {
      updateData.isActive = isActive !== "false";
    }

    // Update homepage image
    const result = await updateHomepageImage(prisma, id, updateData);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Update homepage image error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/homepage-images/:id
 * Delete a homepage image.
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const { id } = await params;
    const result = await deleteHomepageImage(prisma, id);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete homepage image error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
