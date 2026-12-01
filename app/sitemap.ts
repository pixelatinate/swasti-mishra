import type { MetadataRoute } from "next";

const SITE_URL = "https://www.swasti-mishra.com";

// Keep in sync with the pages under app/(site)/.
const PAGES = ["", "/projects", "/writing", "/illustration", "/graphic-design", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
}
