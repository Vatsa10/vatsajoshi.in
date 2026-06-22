import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";

const BASE = "https://www.vatsajoshi.in";

// Static routes — keep in sync with app/*/page.tsx.
const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/experience", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/blog", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes = ROUTES.map(({ path, priority }) => ({
    url: BASE + path,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));
  const postRoutes = POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...staticRoutes, ...postRoutes];
}
