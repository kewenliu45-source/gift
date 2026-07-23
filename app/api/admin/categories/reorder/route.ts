/**
 * Admin Categories Reorder Endpoint
 *
 * POST /api/admin/categories/reorder
 * Reorders categories.
 *
 * Architecture: ARCH-API-305
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { reorderCategories } from "@/lib/cms";
import { createStructuredError } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    // Require authentication
    const authResult = await requireAuth(prisma);
    if ("error" in authResult) {
      return NextResponse.json(authResult.error, { status: authResult.status });
    }

    const body = await request.json();
    const result = await reorderCategories(prisma, body);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Reorder categories error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
