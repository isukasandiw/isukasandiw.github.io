import type { MetadataRoute } from "next";
import { links } from "@/data/links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: links.site }];
}
