import type { MetadataRoute } from "next";

const SITE_URL = "https://dgoacademy.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // no /api routes yet, but keep them out of the index if added later
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
