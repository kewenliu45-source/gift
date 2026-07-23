/**
 * Admin Logout Endpoint
 *
 * POST /api/admin/auth/logout
 * Deletes session and clears cookie.
 *
 * Architecture: ARCH-AUTH-001
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { logoutAdmin } from "@/lib/auth";

export async function POST() {
  try {
    await logoutAdmin(prisma);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { success: true }, // Always return success for logout
    );
  }
}
