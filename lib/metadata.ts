import type { Metadata } from "next";

export const SITE_DESCRIPTION = "Check out what I'm working on!⋆˙⟡";

// Resolved against metadataBase in app/layout.tsx.
const SHARE_IMAGE = "/images/card.png";

// Page-level openGraph replaces the root layout's openGraph rather than
// merging with it, so each page needs the full set (title, description, url
// and image) for its own link preview.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      images: [SHARE_IMAGE],
    },
  };
}
