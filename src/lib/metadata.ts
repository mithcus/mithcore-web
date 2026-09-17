import type { Metadata } from "next";
import { getDictionary, homePath, privacyPath } from "@/content";
import type { Locale } from "@/content/types";
import { siteConfig } from "./site-config";

export function pageMetadata(locale: Locale, privacy = false): Metadata {
  const c = getDictionary(locale);
  const path = privacy ? privacyPath : homePath;
  const title = privacy ? `${c.privacy.title} — MITHCORE` : c.meta.title;
  const description = privacy ? c.privacy.intro : c.meta.description;
  return {
    metadataBase: new URL(siteConfig.url),
    title, description,
    applicationName: "MITHCORE",
    alternates: { canonical: path(locale), languages: { en: path("en"), tr: path("tr"), "x-default": path("en") } },
    openGraph: { type: "website", title, description, siteName: "MITHCORE", url: path(locale), locale: locale === "en" ? "en_US" : "tr_TR", alternateLocale: locale === "en" ? "tr_TR" : "en_US", images: [{ url: locale === "en" ? "/brand/social-en.png" : "/brand/social-tr.png", width: 1200, height: 800, alt: c.meta.socialAlt }] },
    twitter: { card: "summary_large_image", title, description, images: [locale === "en" ? "/brand/social-en.png" : "/brand/social-tr.png"] },
    icons: { icon: [{ url: "/brand/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "32x32" }], apple: "/brand/apple-icon.png" },
    manifest: "/manifest.webmanifest",
    robots: { index: true, follow: true },
  };
}
