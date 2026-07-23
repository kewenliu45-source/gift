/**
 * Sitemap
 *
 * Generates sitemap for public pages only.
 * Admin pages are excluded from the sitemap.
 *
 * Architecture: ARCH-SEO-001
 */

import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://surprisegift.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${BASE_URL}/things-i-can-buy`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  return publicPages;
}
