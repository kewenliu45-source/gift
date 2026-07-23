import Link from "next/link";
import { siteConfig } from "@/lib/config/site";

interface BrandLogoProps {
  href?: string;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ href = siteConfig.routes.home, compact = false, className = "" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 text-[var(--color-text-primary)] ${className}`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--color-coral)] text-white shadow-sm shadow-red-200">
        <svg className="h-7 w-7" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="9" width="20" height="15" rx="3" fill="currentColor" opacity="0.95" />
          <path d="M14 8.5v15.5M5 14h18" stroke="var(--color-coral)" strokeWidth="1.8" />
          <path
            d="M13.8 8.5C11.3 5.1 8.4 4.2 7.1 5.7 5.8 7.2 7.5 9.5 13.8 9.5M14.2 8.5c2.5-3.4 5.4-4.3 6.7-2.8 1.3 1.5-.4 3.8-6.7 3.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-xl font-extrabold tracking-normal">{siteConfig.name}</span>
        {!compact && (
          <span className="block text-xs font-medium text-[var(--color-text-secondary)]">
            Personal Shopping Helper
          </span>
        )}
      </span>
    </Link>
  );
}
