import type { Viewport } from "next";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#101313", colorScheme: "dark light" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><head><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body>{children}</body></html>;
}
