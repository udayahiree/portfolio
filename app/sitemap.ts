import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/projects", "/blog", "/contact"].map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date() }));
}
