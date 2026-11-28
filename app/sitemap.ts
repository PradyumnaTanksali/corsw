import type { MetadataRoute } from "next";
import { projectHref, projects } from "@/lib/projects";

// ponytail: no lastModified (a build timestamp would be a lie).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://corsw.com" }, ...projects.map((p) => ({ url: `https://corsw.com${projectHref(p)}` }))];
}
