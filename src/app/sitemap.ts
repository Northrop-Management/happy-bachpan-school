import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { programs } from "@/data/programs";

const paths = ["/", "/about", "/programs", "/day-care", "/tuition", "/facilities", "/gallery", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteConfig.url ?? "http://localhost:3000";
  return [...paths, ...programs.map((program) => `/programs/${program.slug}`)].map((path) => ({
    url: new URL(path, origin).toString(),
    lastModified: "2026-11-30",
  }));
}
