"use client";

import { useState, useRef, useEffect } from "react";
import { siteConfig } from "@/lib/config/site";
import { CopyWechatButton } from "./CopyWechatButton";

interface WechatPopoverProps {
  children: React.ReactNode;
}

export function WechatPopover({ children }: WechatPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  };

  const handleFocus = () => {
    setIsOpen(true);
  };

  const handleBlur = (e: React.FocusEvent) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}

      {/* Popover */}
      {isOpen && (
        <div
          className="absolute right-0 top-full z-50 mt-3 w-72 rounded-lg border border-[var(--color-border-light)] bg-white p-5 text-center"
          style={{ boxShadow: "var(--shadow-soft)" }}
          role="tooltip"
        >
          {/* Arrow */}
          <div className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-[var(--color-border-light)] bg-white" />

          <div className="relative">
            <p className="mb-3 text-base font-extrabold leading-tight">
              Scan or copy my<br />WeChat ID
            </p>
            {/* QR Code */}
            <div className="flex justify-center mb-3">
              <div className="h-40 w-40 overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={siteConfig.wechat.qrImagePath}
                  alt="WeChat QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* WeChat ID */}
            <div className="text-center mb-3">
              <p className="font-mono text-lg font-extrabold text-[var(--color-wechat)]">{siteConfig.wechat.id}</p>
            </div>

            {/* Copy Button */}
            <CopyWechatButton variant="ghost" size="md" className="w-full bg-[var(--color-bg-mint)]" />
          </div>
        </div>
      )}
    </div>
  );
}
