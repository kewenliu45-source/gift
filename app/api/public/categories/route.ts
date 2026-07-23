/**
 * Public Categories Endpoint
 *
 * GET /api/public/categories
 * Returns active categories sorted by sortOrder for public display.
 *
 * Architecture: ARCH-API-002
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveCategories } from "@/lib/cms";

export async function GET() {
  try {
    const categories = await getActiveCategories(prisma);
    return NextResponse.json(categories);
  } catch (error) {
    console.error("Public categories error:", error);
    return NextResponse.json([], { status: 500 });
  }
}
