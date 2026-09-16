import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/content";
import { CoreMark, Arrow } from "@/components/icons";
import "./globals.css";

export const metadata: Metadata = { title: "404 — Mithcore", robots: { index: false, follow: false } };
export default function GlobalNotFound() {
  const en = getDictionary("en");
  const tr = getDictionary("tr");
  return <html lang="en" data-scroll-behavior="smooth"><body><main className="privacy-page shell"><Link href="/" className="wordmark" aria-label={en.nav.home}><CoreMark/><span>mithcore</span></Link><p className="eyebrow" style={{marginTop: 70}}>404</p><h1>{en.notFound.title}</h1><p className="privacy-intro">{en.notFound.description}</p><Link className="button button-primary" style={{marginTop: 25}} href="/">{en.notFound.back}<Arrow/></Link><section lang="tr"><h2>{tr.notFound.title}</h2><p>{tr.notFound.description}</p><Link href="/tr/" className="text-link" style={{marginTop: 15}}>{tr.notFound.back}<Arrow/></Link></section></main></body></html>;
}
