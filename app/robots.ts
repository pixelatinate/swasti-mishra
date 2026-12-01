import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The Sanity Studio and API routes aren't pages anyone should land on
      // from a search result.
      disallow: ["/studio", "/api/"],
    },
    sitemap: "https://www.swasti-mishra.com/sitemap.xml",
  };
}
