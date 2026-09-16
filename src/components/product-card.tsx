import Image from "next/image";
import type { Product } from "@/content/products";
import type { Dictionary, Locale } from "@/content/types";
import { Arrow } from "./icons";
import { ArcveniPreview } from "./arcveni-preview";

export function ProductCard({ product, locale, content }: { product: Product; locale: Locale; content: Dictionary }) {
  return <article className="product-card" id={product.slug}>
    <div className="product-copy">
      <div className="product-top"><span className="mono">{content.products.ownProduct}</span><span className="status-badge"><i/>{product.releaseStatus[locale]}</span></div>
      <div><h3 className="product-name">{product.name}</h3><p className="product-tagline">{product.tagline[locale]}</p><p className="product-description">{product.shortDescription[locale]}</p></div>
      <div className="product-bottom"><span className="product-category">{product.category[locale]}</span><details className="product-details"><summary>{content.products.detail}<span aria-hidden="true">+</span></summary><p>{product.detail[locale]}</p></details>{product.websiteUrl && <a href={product.websiteUrl} className="text-link">{product.name}<Arrow diagonal/></a>}</div>
    </div>
    <div className="product-visual"><div className="product-grid" aria-hidden="true"/>{product.visual === "arcveni" ? <ArcveniPreview locale={locale} content={content.mockup}/> : <Image src={product.visual.src} alt={product.visual.alt[locale]} width={800} height={600}/>}<p className="mockup-caption"><span className="caption-dot"/>{content.products.concept}</p></div>
  </article>;
}
