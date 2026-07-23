/**
 * Public Products Endpoint
 *
 * GET /api/public/products
 * Returns active products sorted by sortOrder for public display.
 *
 * Architecture: ARCH-API-003
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveProducts, getFeaturedProducts } from "@/lib/cms";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit");
    const featured = searchParams.get("featured");

    let products;

    if (featured === "true" && limit) {
      products = await getFeaturedProducts(prisma, parseInt(limit, 10));
    } else {
      products = await getActiveProducts(prisma);
    }

    return NextResponse.json(products);
  } catch (error) {
    console.error("Public products error:", error);
    return NextResponse.json([], { status: 500 });
  }
}
