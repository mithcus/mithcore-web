import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { homePath, privacyPath } from "@/content";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [homePath, privacyPath].flatMap(path => (["en", "tr"] as const).map(locale => ({
    url: new URL(path(locale), siteConfig.url).href,
    alternates: { languages: { en: new URL(path("en"), siteConfig.url).href, tr: new URL(path("tr"), siteConfig.url).href, "x-default": new URL(path("en"), siteConfig.url).href } },
  })));
}
