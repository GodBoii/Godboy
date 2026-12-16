import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const siteOrigin = "https://godboy.dpdns.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work", "/studio", ...projects.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
