/**
 * Admin Media Delete Endpoint
 *
 * DELETE /api/admin/media/:id
 * Deletes a media asset if it's not referenced by homepage images or categories.
 *
 * Architecture: ARCH-API-102
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { deleteMedia, getMediaById } from "@/lib/media";
import { createStructuredError } from "@/lib/validation";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/admin/media/:id
 * Get a specific media asset.
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const result = await getMediaById(prisma, id);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 404 });
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Media get error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/media/:id
 * Delete a media asset.
 * Returns 409 Conflict if the media is still referenced.
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const result = await deleteMedia(prisma, id);

    if (!result.success) {
      const status =
        result.error.error.code === "NOT_FOUND"
          ? 404
          : result.error.error.code === "CONFLICT"
            ? 409
            : 500;
      return NextResponse.json(result.error, { status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Media delete error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
