/**
 * Robots.txt
 *
 * Disallows admin pages from being indexed.
 * Allows public pages to be indexed.
 *
 * Architecture: ARCH-SEO-001
 */

import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://surprisegift.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
