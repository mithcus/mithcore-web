import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/content";
import { Arrow } from "@/components/icons";
import { Brand } from "@/components/brand";
import { brandAsset, brandIcons } from "@/lib/brand-assets";
import "./globals.css";

export const metadata: Metadata = { title: "404 — MITHCORE", icons: brandIcons, manifest: brandAsset("/manifest.webmanifest"), robots: { index: false, follow: false } };
export default function GlobalNotFound() {
  const en = getDictionary("en");
  const tr = getDictionary("tr");
  return <html lang="en" data-scroll-behavior="smooth"><body><main className="privacy-page shell"><Brand locale="en" label={en.nav.home} /><p className="eyebrow" style={{marginTop: 70}}>404</p><h1>{en.notFound.title}</h1><p className="privacy-intro">{en.notFound.description}</p><Link className="button button-primary" style={{marginTop: 25}} href="/">{en.notFound.back}<Arrow/></Link><section lang="tr"><h2>{tr.notFound.title}</h2><p>{tr.notFound.description}</p><Link href="/tr/" className="text-link" style={{marginTop: 15}}>{tr.notFound.back}<Arrow/></Link></section></main></body></html>;
}
