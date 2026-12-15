import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1 },
    { path: "/games/", priority: 0.9 },
    { path: "/about/", priority: 0.7 },
    { path: "/contact/", priority: 0.6 },
    { path: "/privacy-policy/", priority: 0.4 },
    { path: "/delete-account/", priority: 0.4 },
  ] as const;

  return routes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
