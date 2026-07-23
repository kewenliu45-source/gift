/**
 * Admin Login Endpoint
 *
 * POST /api/admin/auth/login
 * Authenticates admin user and creates session.
 *
 * Architecture: ARCH-AUTH-001
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { loginAdmin, setSessionCookie } from "@/lib/auth";
import { createStructuredError } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        createStructuredError("VALIDATION_ERROR", "Email and password are required.", {
          ...(!email && { email: "Email is required." }),
          ...(!password && { password: "Password is required." }),
        }),
        { status: 400 }
      );
    }

    // Attempt login
    const result = await loginAdmin(prisma, email, password);

    if (!result.success) {
      return NextResponse.json(result.error, { status: 401 });
    }

    // Set session cookie
    await setSessionCookie(result.data.session.id);

    return NextResponse.json({
      user: {
        id: result.data.user.id,
        email: result.data.user.email,
      },
      expiresAt: result.data.session.expiresAt,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      createStructuredError("INTERNAL_ERROR", "An unexpected error occurred."),
      { status: 500 }
    );
  }
}
