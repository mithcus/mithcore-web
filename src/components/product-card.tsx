import Image from "next/image";
import type { Product } from "@/content/products";
import type { Dictionary, Locale } from "@/content/types";
import { Arrow } from "./icons";

export function ProductCard({ product, locale, content: c }: { product: Product; locale: Locale; content: Dictionary["products"] }) {
  const { desktop, mobile, alt } = product.visual;
  const website = product.website?.[locale];
  const preview = <picture>
    {mobile && <source media="(max-width: 540px)" srcSet={mobile.src[locale]} width={mobile.width} height={mobile.height} />}
    <Image src={desktop.src[locale]} alt={alt[locale]} width={desktop.width} height={desktop.height} />
  </picture>;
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
    </div>
    {website ? (
      <a className="project-visual product-visual" href={website.href}
        aria-label={website.label} target="_blank" rel="noopener noreferrer">
        {preview}
        <Arrow diagonal />
      </a>
    ) : (
      <div className="project-visual product-visual">{preview}</div>
    )}
  </article>;
}
