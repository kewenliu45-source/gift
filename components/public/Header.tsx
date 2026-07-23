"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/config/site";
import { WechatPopover } from "./WechatPopover";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: siteConfig.routes.home, label: "Home" },
    { href: siteConfig.routes.thingsICanBuy, label: "Things I Can Buy" },
    { href: siteConfig.routes.contact, label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border-light)] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-7 text-sm font-bold transition-colors ${
                pathname === item.href
                  ? "text-[var(--color-coral)] after:absolute after:bottom-4 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[var(--color-coral)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-coral)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop WeChat CTA */}
        <div className="hidden md:block">
          <WechatPopover>
            <button className="btn-wechat text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9.6 5.2C5.4 5.2 2 7.9 2 11.3c0 1.9 1.1 3.6 2.8 4.7l-.6 2.1 2.4-1.2c.9.3 1.9.5 3 .5 4.2 0 7.6-2.7 7.6-6.1S13.8 5.2 9.6 5.2Zm-2.5 5.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm5 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
                <path d="M22 14.6c0-2.7-2.7-4.9-6.1-5.1.2.6.4 1.2.4 1.8 0 3.9-3.8 7.1-8.6 7.1h-.3c1.1 1.1 2.9 1.8 4.8 1.8.9 0 1.7-.1 2.4-.4l2 1 .5-1.7c2.9-.7 4.9-2.4 4.9-4.5Z" />
              </svg>
              WeChat
            </button>
          </WechatPopover>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link href={siteConfig.routes.contact} className="btn-wechat px-4 py-2 text-sm">
            Contact
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="grid h-10 w-10 place-items-center rounded-lg text-[var(--color-text-primary)] hover:bg-[var(--color-bg-soft-red)]"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-[var(--color-border-light)] bg-white md:hidden">
          <nav className="px-4 py-4 space-y-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-bold transition-colors ${
                  pathname === item.href
                    ? "bg-[var(--color-bg-soft-red)] text-[var(--color-coral)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-primary)]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile WeChat CTA */}
            <div className="border-t border-[var(--color-border-light)] pt-2">
              <Link
                href={siteConfig.routes.contact}
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-wechat w-full text-sm"
              >
                {siteConfig.cta.addOnWechat}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
