import Image from "next/image";
import type { Product } from "@/content/products";
import type { Dictionary, Locale } from "@/content/types";
import { Arrow } from "./icons";
import { ArcveniPreview } from "./arcveni-preview";

export function ProductCard({ product, locale, content }: { product: Product; locale: Locale; content: Dictionary }) {
  const c = content.products;
  return <article className="project product-card" id={product.slug}>
    <div className="project-copy">
      <div className="project-meta">
        <span>{c.ownProduct}</span>
        <span>{product.category[locale]}</span>
      </div>
      <div className="product-heading">
        <h3>{product.name}</h3>
        {product.status === "coming-soon" && <span className="status-badge">{product.releaseStatus[locale]}</span>}
      </div>
      <p>{product.shortDescription[locale]}</p>
      <details className="product-details">
        <summary className="text-link">
          <span>{c.detail}</span><span>{c.collapse}</span><Arrow />
        </summary>
        <p>{product.detail[locale]}</p>
      </details>
      {product.websiteUrl && <a href={product.websiteUrl} className="text-link">{product.name}<Arrow diagonal /></a>}
    </div>
    <figure className="project-visual product-visual">
      {product.visual === "arcveni" ? <ArcveniPreview locale={locale} content={content.mockup} />
        : <Image src={product.visual.src} alt={product.visual.alt[locale]} width={800} height={600} />}
      <figcaption className="mockup-caption">{c.concept}</figcaption>
    </figure>
  </article>;
}
