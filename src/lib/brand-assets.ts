import type { Metadata } from "next";

// A new URL prevents browsers from keeping the previous monogram in the tab cache.
export const brandRevision = "m-final-20260918";
export const brandAsset = (path: string) => `${path}?v=${brandRevision}`;
export const brandIcons: Metadata["icons"] = {
  icon: [
    { url: brandAsset("/favicon.ico"), type: "image/x-icon", sizes: "16x16 32x32 48x48" },
    { url: brandAsset("/brand/favicon-16.png"), type: "image/png", sizes: "16x16" },
    { url: brandAsset("/brand/favicon-32.png"), type: "image/png", sizes: "32x32" },
    { url: brandAsset("/brand/favicon-48.png"), type: "image/png", sizes: "48x48" },
    { url: brandAsset("/brand/favicon.svg"), type: "image/svg+xml", sizes: "any" },
  ],
  apple: [{ url: brandAsset("/brand/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
};
