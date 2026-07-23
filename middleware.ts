/**
 * Next.js Middleware
 *
 * Protects admin routes by checking for valid session cookie.
 * Redirects unauthenticated users to /admin login page.
 *
 * Architecture: ARCH-SEC-001
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE_NAME = "sg_admin_session";

// Routes that require authentication
const PROTECTED_ROUTES = ["/admin/dashboard"];

// Routes that are admin-only but don't require auth (login page)
const ADMIN_ROUTES = ["/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME);

  // Check if the route is protected
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // If accessing a protected route without a session cookie, redirect to login
  if (isProtectedRoute && !sessionCookie) {
    const loginUrl = new URL("/admin", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If accessing login page with a valid session, redirect to dashboard
  if (pathname === "/admin" && sessionCookie) {
    const dashboardUrl = new URL("/admin/dashboard", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
};
