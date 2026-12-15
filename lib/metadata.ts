import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

function canonicalPath(path: string) {
  if (path === "/") {
    return "/";
  }

  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonical = new URL(canonicalPath(path), siteConfig.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — independent games made to be shared`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}
