/**
 * Admin Category Single Item Endpoints
 *
 * GET /api/admin/categories/:id - Get single category
 * PATCH /api/admin/categories/:id - Update category
 * DELETE /api/admin/categories/:id - Delete category
 *
 * Architecture: ARCH-API-303, ARCH-API-304
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { updateCategory, deleteCategory } from "@/lib/cms";
import { uploadMedia } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/admin/categories/:id
 * Update an existing category.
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
      const title = formData.get("title") as string | null;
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

      updateData.mediaAssetId = uploadResult.data.id;
    }

    // Handle other fields
    const title = formData.get("title");
    if (title !== null && title !== undefined) {
      updateData.title = title as string;
    }

    const description = formData.get("description");
    if (description !== null && description !== undefined) {
      updateData.description = description as string;
    }

    const ctaLabel = formData.get("ctaLabel");
    if (ctaLabel !== null && ctaLabel !== undefined) {
      updateData.ctaLabel = ctaLabel as string;
    }

    const sortOrder = formData.get("sortOrder");
    if (sortOrder !== null && sortOrder !== undefined) {
      updateData.sortOrder = parseInt(sortOrder as string, 10);
    }

    const isActive = formData.get("isActive");
    if (isActive !== null && isActive !== undefined) {
      updateData.isActive = isActive !== "false";
    }

    // Update category
    const result = await updateCategory(prisma, id, updateData);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Update category error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/categories/:id
 * Delete a category.
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const { id } = await params;
    const result = await deleteCategory(prisma, id);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
