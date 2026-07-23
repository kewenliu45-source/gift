import Link from "next/link";
import { siteConfig } from "@/lib/config/site";

interface ProductCardProps {
  title: string;
  description: string;
  referencePrice: string;
  platform: string;
  imageUrl: string | null;
  altText: string;
  ctaLabel?: string;
}

export function ProductCard({
  title,
  description,
  referencePrice,
  platform,
  imageUrl,
  altText,
  ctaLabel = siteConfig.cta.askOnWechat,
}: ProductCardProps) {
  return (
    <div className="card overflow-hidden group">
      {/* Image */}
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[var(--color-text-tertiary)]">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-base mb-1 line-clamp-2">{title}</h3>
        <p className="text-sm text-[var(--color-text-secondary)] mb-3 line-clamp-2">
          {description}
        </p>

        {/* Price and Platform */}
        <div className="flex flex-wrap gap-2 mb-4">
          {referencePrice && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--color-bg-peach)] text-[var(--color-text-primary)]">
              {referencePrice}
            </span>
          )}
          {platform && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-[var(--color-text-secondary)]">
              {platform}
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          href={siteConfig.routes.contact}
          className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-wechat)] text-white hover:bg-[var(--color-wechat-hover)] transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
