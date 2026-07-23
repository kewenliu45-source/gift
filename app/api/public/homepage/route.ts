/**
 * Public Homepage Endpoint
 *
 * GET /api/public/homepage
 * Returns active homepage images and categories for public display.
 *
 * Architecture: ARCH-API-001
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveHomepageImages, getActiveCategories } from "@/lib/cms";

export async function GET() {
  try {
    const [homepageImages, categories] = await Promise.all([
      getActiveHomepageImages(prisma),
      getActiveCategories(prisma),
    ]);

    return NextResponse.json({
      homepageImages,
      categories,
    });
  } catch (error) {
    console.error("Public homepage error:", error);
    return NextResponse.json({
      homepageImages: [],
      categories: [],
    }, { status: 500 });
  }
}
