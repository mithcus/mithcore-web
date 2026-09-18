import type { MetadataRoute } from "next";
import { brandAsset } from "@/lib/brand-assets";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "MITHCORE", short_name: "MITHCORE", start_url: "/", display: "browser", background_color: "#101313", theme_color: "#101313", icons: [{ src: brandAsset("/brand/core-192.png"), sizes: "192x192", type: "image/png" }, { src: brandAsset("/brand/core-512.png"), sizes: "512x512", type: "image/png" }] };
}
