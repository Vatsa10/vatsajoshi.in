import type { MetadataRoute } from "next";

const SITE = "https://vatsajoshi.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/#about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/#work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/#process`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/#contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
