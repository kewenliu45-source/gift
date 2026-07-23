import Link from "next/link";
import { siteConfig } from "@/lib/config/site";

interface CategoryCardProps {
  title: string;
  description: string;
  imageUrl: string | null;
  altText: string;
  ctaLabel?: string;
}

export function CategoryCard({
  title,
  description,
  imageUrl,
  altText,
  ctaLabel = siteConfig.cta.askOnWechat,
}: CategoryCardProps) {
  return (
    <div className="group overflow-hidden rounded-lg border border-[var(--color-border-light)] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-bg-peach)]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[var(--color-coral)]">
            <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute -bottom-5 left-6 grid h-12 w-12 place-items-center rounded-full bg-white text-[var(--color-coral)] shadow-md">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M20 7h-4.2A3 3 0 1 0 12 4.4 3 3 0 1 0 8.2 7H4v5h16V7Z" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M5 12v7h14v-7M12 7v12" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-8">
        <h3 className="mb-2 line-clamp-2 text-xl font-extrabold leading-tight">{title}</h3>
        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
        <Link
          href={siteConfig.routes.contact}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-coral)] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-coral-hover)]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M9.6 5.2C5.4 5.2 2 7.9 2 11.3c0 1.9 1.1 3.6 2.8 4.7l-.6 2.1 2.4-1.2c.9.3 1.9.5 3 .5 4.2 0 7.6-2.7 7.6-6.1S13.8 5.2 9.6 5.2Zm-2.5 5.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm5 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
            <path d="M22 14.6c0-2.7-2.7-4.9-6.1-5.1.2.6.4 1.2.4 1.8 0 3.9-3.8 7.1-8.6 7.1h-.3c1.1 1.1 2.9 1.8 4.8 1.8.9 0 1.7-.1 2.4-.4l2 1 .5-1.7c2.9-.7 4.9-2.4 4.9-4.5Z" />
          </svg>
          {ctaLabel}
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
