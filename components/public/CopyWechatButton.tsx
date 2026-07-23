"use client";

import { useState, useCallback } from "react";
import { siteConfig } from "@/lib/config/site";

interface CopyWechatButtonProps {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  showId?: boolean;
  className?: string;
}

export function CopyWechatButton({
  variant = "primary",
  size = "md",
  showId = false,
  className = "",
}: CopyWechatButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.wechat.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = siteConfig.wechat.id;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClasses = {
    primary: "bg-[var(--color-wechat)] text-white hover:bg-[var(--color-wechat-hover)]",
    outline: "border-2 border-[var(--color-wechat)] text-[var(--color-wechat)] hover:bg-[var(--color-wechat)] hover:text-white",
    ghost: "text-[var(--color-wechat)] hover:bg-green-50",
  };

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-wechat)] focus-visible:ring-offset-2 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      aria-label={copied ? "Copied!" : `Copy WeChat ID: ${siteConfig.wechat.id}`}
    >
      {copied ? (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {siteConfig.cta.copied}
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          {siteConfig.cta.copyWechatId}
          {showId && <span className="font-mono text-xs opacity-75">({siteConfig.wechat.id})</span>}
        </>
      )}
    </button>
  );
}
