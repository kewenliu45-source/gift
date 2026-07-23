"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BrandLogo } from "@/components/public/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fillLocalCredentials = () => {
    setEmail("admin@surprisegift.com");
    setPassword("admin123");
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error?.message || "Login failed. Please check your credentials.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[var(--color-bg-primary)] to-[var(--color-bg-peach)] px-4 py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <BrandLogo />
        <Link href="/" className="text-sm font-bold text-[var(--color-text-primary)] hover:text-[var(--color-coral)]">
          Back to website
        </Link>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl overflow-hidden rounded-lg bg-white shadow-2xl md:grid-cols-2">
        <div className="hidden bg-[var(--color-bg-peach)] p-10 md:flex md:flex-col md:justify-end">
          <div className="rounded-lg bg-white/70 p-8">
            <p className="eyebrow mb-3">Admin Login</p>
            <h1 className="text-4xl font-extrabold leading-tight">Manage your Surprise Gift website.</h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-secondary)]">
              Secure access for homepage images and product categories.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-14">
          <div className="mb-8">
            <div className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-[var(--color-bg-soft-red)] text-[var(--color-coral)]">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M12 3 5 6v5c0 4.4 2.9 8.3 7 9.6 4.1-1.3 7-5.2 7-9.6V6l-7-3Z" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="m9 12 2 2 4-5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold">Surprise Gift Admin</h2>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              Manage images and categories for your website.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-4 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]"
                placeholder="Enter your email"
                required
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-bold">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-4 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-coral)]"
                placeholder="Enter your password"
                required
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button type="submit" disabled={isLoading} className="btn-primary w-full py-4 disabled:opacity-50">
              {isLoading ? "Logging in..." : "Log in"}
            </button>
            <button
              type="button"
              onClick={fillLocalCredentials}
              className="w-full rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm font-bold text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-primary)]"
            >
              Fill local admin credentials
            </button>
          </form>

          <div className="mt-8 rounded-lg bg-[var(--color-bg-primary)] p-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Local login: admin@surprisegift.com / admin123. Change this before publishing.
          </div>
        </div>
      </div>
    </div>
  );
}
