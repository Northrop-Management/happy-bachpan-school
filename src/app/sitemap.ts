import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { programs } from "@/data/programs";

const LAST_MODIFIED = "2026-12-14";

const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/programs", changeFrequency: "monthly", priority: 0.9 },
  { path: "/day-care", changeFrequency: "monthly", priority: 0.9 },
  { path: "/tuition", changeFrequency: "monthly", priority: 0.9 },
  { path: "/facilities", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.85 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteConfig.url ?? "http://localhost:3000";

  const programRoutes = programs.map((program) => ({
    url: new URL(`/programs/${program.slug}`, origin).toString(),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route.path, origin).toString(),
      lastModified: LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...programRoutes,
  ];
}
