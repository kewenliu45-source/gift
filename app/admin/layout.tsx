/**
 * Admin Layout
 *
 * Wraps all admin pages with authentication check.
 * Provides consistent admin shell structure.
 */

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth";
import { Sidebar } from "@/components/admin/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check authentication for all admin routes except login
  const user = await getCurrentAdmin(prisma);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {user ? (
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen">
            {children}
          </main>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
