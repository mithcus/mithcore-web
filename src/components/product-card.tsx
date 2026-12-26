import Image from "next/image";
import type { Product } from "@/content/products";
import type { Dictionary, Locale } from "@/content/types";
import { Arrow } from "./icons";

export function ProductCard({ product, locale, content: c }: { product: Product; locale: Locale; content: Dictionary["products"] }) {
  const { desktop, mobile, alt } = product.visual;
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
    <div className="project-visual product-visual">
      <picture>
        {mobile && <source media="(max-width: 540px)" srcSet={mobile.src[locale]} width={mobile.width} height={mobile.height} />}
        <Image src={desktop.src[locale]} alt={alt[locale]} width={desktop.width} height={desktop.height} />
      </picture>
    </div>
  </article>;
}
