/**
 * Authentication Tests
 *
 * Tests for admin authentication, session management, and route protection.
 */

import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { PrismaClient } from "@prisma/client";
import {
  hashPassword,
  verifyPassword,
  createSession,
  validateSession,
  deleteSession,
  cleanupExpiredSessions,
  loginAdmin,
} from "@/lib/auth";

const prisma = new PrismaClient();

// Test admin credentials
const TEST_EMAIL = "test@surprisegift.com";
const TEST_PASSWORD = "testpassword123";

describe("Authentication", () => {
  let adminUserId: string;

  beforeAll(async () => {
    // Create test admin user
    const passwordHash = await hashPassword(TEST_PASSWORD);
    const user = await prisma.adminUser.create({
      data: {
        email: TEST_EMAIL,
        passwordHash,
      },
    });
    adminUserId = user.id;
  });

  afterAll(async () => {
    // Clean up test data
    await prisma.adminSession.deleteMany({});
    await prisma.adminUser.delete({ where: { id: adminUserId } });
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    // Clean up sessions before each test
    await prisma.adminSession.deleteMany({});
  });

  describe("Password Hashing", () => {
    it("should hash a password", async () => {
      const hash = await hashPassword(TEST_PASSWORD);
      expect(hash).toBeTruthy();
      expect(hash).not.toBe(TEST_PASSWORD);
      expect(hash.length).toBeGreaterThan(20);
    });

    it("should verify a correct password", async () => {
      const hash = await hashPassword(TEST_PASSWORD);
      const isValid = await verifyPassword(TEST_PASSWORD, hash);
      expect(isValid).toBe(true);
    });

    it("should reject an incorrect password", async () => {
      const hash = await hashPassword(TEST_PASSWORD);
      const isValid = await verifyPassword("wrongpassword", hash);
      expect(isValid).toBe(false);
    });

    it("should generate different hashes for the same password", async () => {
      const hash1 = await hashPassword(TEST_PASSWORD);
      const hash2 = await hashPassword(TEST_PASSWORD);
      expect(hash1).not.toBe(hash2);
    });
  });

  describe("Session Management", () => {
    it("should create a session", async () => {
      const session = await createSession(prisma, adminUserId);
      expect(session.id).toBeTruthy();
      expect(session.adminUserId).toBe(adminUserId);
      expect(session.expiresAt).toBeInstanceOf(Date);
      expect(session.expiresAt.getTime()).toBeGreaterThan(Date.now());
    });

    it("should validate a valid session", async () => {
      const session = await createSession(prisma, adminUserId);
      const validated = await validateSession(prisma, session.id);
      expect(validated).toBeTruthy();
      expect(validated?.id).toBe(session.id);
      expect(validated?.adminUserId).toBe(adminUserId);
    });

    it("should reject an invalid session ID", async () => {
      const validated = await validateSession(prisma, "invalid-session-id");
      expect(validated).toBeNull();
    });

    it("should delete a session", async () => {
      const session = await createSession(prisma, adminUserId);
      await deleteSession(prisma, session.id);
      const validated = await validateSession(prisma, session.id);
      expect(validated).toBeNull();
    });

    it("should clean up expired sessions", async () => {
      // Create a session with past expiry
      const expiredSession = await prisma.adminSession.create({
        data: {
          adminUserId,
          expiresAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
        },
      });

      // Create a valid session
      await createSession(prisma, adminUserId);

      const cleanedCount = await cleanupExpiredSessions(prisma);
      expect(cleanedCount).toBe(1);

      // Verify expired session is gone
      const validated = await validateSession(prisma, expiredSession.id);
      expect(validated).toBeNull();
    });
  });

  describe("Login", () => {
    it("should login with valid credentials", async () => {
      const result = await loginAdmin(prisma, TEST_EMAIL, TEST_PASSWORD);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.user.email).toBe(TEST_EMAIL);
        expect(result.data.session.id).toBeTruthy();
      }
    });

    it("should reject invalid email", async () => {
      const result = await loginAdmin(prisma, "wrong@email.com", TEST_PASSWORD);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should reject invalid password", async () => {
      const result = await loginAdmin(prisma, TEST_EMAIL, "wrongpassword");
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should be case-insensitive for email", async () => {
      const result = await loginAdmin(prisma, TEST_EMAIL.toUpperCase(), TEST_PASSWORD);
      expect(result.success).toBe(true);
    });
  });
});
