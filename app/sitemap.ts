import type { MetadataRoute } from "next";

const BASE = "https://www.vatsajoshi.in";

// Static routes — keep in sync with app/*/page.tsx.
const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/experience", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
  { path: "/blog", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: BASE + path,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
