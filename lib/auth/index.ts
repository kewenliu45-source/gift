/**
 * Authentication Service
 *
 * Owner-only authentication with secure session management.
 * Uses bcryptjs for password hashing and secure HTTP-only cookies for sessions.
 *
 * Architecture: ARCH-AUTH-001, ARCH-SEC-001, ARCH-SEC-002, ARCH-SEC-003
 */

import { PrismaClient, Prisma } from "@prisma/client";
import { compare, hash } from "bcryptjs";
import { randomUUID } from "crypto";
import { cookies } from "next/headers";
import {
  createStructuredError,
  type StructuredError,
} from "@/lib/validation";

// ─── Constants ────────────────────────────────────────────────────────────────

const SESSION_COOKIE_NAME = "sg_admin_session";
const SESSION_DURATION_HOURS = 24;
const PASSWORD_HASH_ROUNDS = 12;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SessionData {
  id: string;
  adminUserId: string;
  expiresAt: Date;
}

export type AuthResult<T> =
  | { success: true; data: T }
  | { success: false; error: StructuredError };

// ─── Password Functions ───────────────────────────────────────────────────────

/**
 * Hash a password using bcryptjs.
 */
export async function hashPassword(password: string): Promise<string> {
  return hash(password, PASSWORD_HASH_ROUNDS);
}

/**
 * Verify a password against a hash.
 */
export async function verifyPassword(
  password: string,
  passwordHash: string
): Promise<boolean> {
  return compare(password, passwordHash);
}

// ─── Session Functions ────────────────────────────────────────────────────────

/**
 * Create a new session for an admin user.
 */
export async function createSession(
  prisma: PrismaClient,
  adminUserId: string
): Promise<SessionData> {
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + SESSION_DURATION_HOURS);

  const session = await prisma.adminSession.create({
    data: {
      adminUserId,
      expiresAt,
    },
  });

  return {
    id: session.id,
    adminUserId: session.adminUserId,
    expiresAt: session.expiresAt,
  };
}

/**
 * Validate a session ID and return the session data if valid.
 */
export async function validateSession(
  prisma: PrismaClient,
  sessionId: string
): Promise<SessionData | null> {
  const session = await prisma.adminSession.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    return null;
  }

  // Check if session has expired
  if (session.expiresAt < new Date()) {
    // Clean up expired session
    await prisma.adminSession.delete({ where: { id: sessionId } }).catch(() => {});
    return null;
  }

  return {
    id: session.id,
    adminUserId: session.adminUserId,
    expiresAt: session.expiresAt,
  };
}

/**
 * Delete a session (logout).
 */
export async function deleteSession(
  prisma: PrismaClient,
  sessionId: string
): Promise<void> {
  await prisma.adminSession.delete({ where: { id: sessionId } }).catch(() => {});
}

/**
 * Clean up all expired sessions.
 */
export async function cleanupExpiredSessions(
  prisma: PrismaClient
): Promise<number> {
  const result = await prisma.adminSession.deleteMany({
    where: {
      expiresAt: { lt: new Date() },
    },
  });
  return result.count;
}

// ─── Cookie Functions ─────────────────────────────────────────────────────────

/**
 * Set the session cookie in the response.
 */
export async function setSessionCookie(sessionId: string): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_DURATION_HOURS * 60 * 60,
    });
  } catch {
    // cookies() may not be available in all contexts
  }
}

/**
 * Get the session ID from the cookie.
 */
export async function getSessionIdFromCookie(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    return sessionCookie?.value ?? null;
  } catch {
    return null;
  }
}

/**
 * Clear the session cookie.
 */
export async function clearSessionCookie(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  } catch {
    // cookies() may not be available in all contexts
  }
}

// ─── Authentication Functions ─────────────────────────────────────────────────

/**
 * Authenticate an admin user with email and password.
 * Returns session data on success.
 */
export async function loginAdmin(
  prisma: PrismaClient,
  email: string,
  password: string
): Promise<AuthResult<{ user: AdminUser; session: SessionData }>> {
  // Find user by email
  const user = await prisma.adminUser.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!user) {
    return {
      success: false,
      error: createStructuredError("UNAUTHORIZED", "Invalid email or password."),
    };
  }

  // Verify password
  const isValidPassword = await verifyPassword(password.trim(), user.passwordHash);
  if (!isValidPassword) {
    return {
      success: false,
      error: createStructuredError("UNAUTHORIZED", "Invalid email or password."),
    };
  }

  // Create session
  const session = await createSession(prisma, user.id);

  return {
    success: true,
    data: {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      session,
    },
  };
}

/**
 * Get the current authenticated admin user from the request.
 * Returns null if not authenticated.
 */
export async function getCurrentAdmin(
  prisma: PrismaClient
): Promise<AdminUser | null> {
  const sessionId = await getSessionIdFromCookie();
  if (!sessionId) {
    return null;
  }

  const session = await validateSession(prisma, sessionId);
  if (!session) {
    return null;
  }

  const user = await prisma.adminUser.findUnique({
    where: { id: session.adminUserId },
  });

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Require authentication. Returns user or throws error response.
 * Use this in API routes that require authentication.
 */
export async function requireAuth(
  prisma: PrismaClient
): Promise<{ user: AdminUser } | { error: StructuredError; status: number }> {
  const user = await getCurrentAdmin(prisma);
  if (!user) {
    return {
      error: createStructuredError("UNAUTHORIZED", "Authentication required."),
      status: 401,
    };
  }
  return { user };
}

/**
 * Logout the current admin user.
 */
export async function logoutAdmin(prisma: PrismaClient): Promise<void> {
  const sessionId = await getSessionIdFromCookie();
  if (sessionId) {
    await deleteSession(prisma, sessionId);
  }
  await clearSessionCookie();
}
