/**
 * Admin Product Single Item Endpoints
 *
 * GET /api/admin/products/:id - Get single product
 * PATCH /api/admin/products/:id - Update product
 * DELETE /api/admin/products/:id - Delete product
 *
 * Architecture: ARCH-API-403, ARCH-API-404
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { updateProduct, deleteProduct } from "@/lib/cms";
import { uploadMedia } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/admin/products/:id
 * Update an existing product.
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

    const referencePrice = formData.get("referencePrice");
    if (referencePrice !== null && referencePrice !== undefined) {
      updateData.referencePrice = referencePrice as string;
    }

    const platform = formData.get("platform");
    if (platform !== null && platform !== undefined) {
      updateData.platform = platform as string;
    }

    const categoryId = formData.get("categoryId");
    if (categoryId !== null && categoryId !== undefined) {
      updateData.categoryId = categoryId as string;
    }

    const sortOrder = formData.get("sortOrder");
    if (sortOrder !== null && sortOrder !== undefined) {
      updateData.sortOrder = parseInt(sortOrder as string, 10);
    }

    const isActive = formData.get("isActive");
    if (isActive !== null && isActive !== undefined) {
      updateData.isActive = isActive !== "false";
    }

    // Update product
    const result = await updateProduct(prisma, id, updateData);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Update product error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/products/:id
 * Delete a product.
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const { id } = await params;
    const result = await deleteProduct(prisma, id);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete product error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
