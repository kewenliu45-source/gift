import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-light)] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <BrandLogo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Your personal shopping helper for buying from Chinese platforms.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={siteConfig.routes.home} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-coral)]">
                  Home
                </Link>
              </li>
              <li>
                <Link href={siteConfig.routes.thingsICanBuy} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-coral)]">
                  Things I Can Buy
                </Link>
              </li>
              <li>
                <Link href={siteConfig.routes.contact} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-coral)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">Contact</h3>
            <div className="space-y-3 text-sm text-[var(--color-text-secondary)]">
              <p>
                WeChat ID: <span className="font-mono font-bold text-[var(--color-wechat)]">{siteConfig.wechat.id}</span>
              </p>
              <p className="text-xs leading-relaxed text-[var(--color-text-tertiary)]">
                {siteConfig.paypal.boundary}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--color-border-light)] pt-8 text-center">
          <p className="text-xs text-[var(--color-text-tertiary)]">
            Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
            {siteConfig.paypal.note}
          </p>
        </div>
      </div>
    </footer>
  );
}
