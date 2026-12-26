import Image from "next/image";
import { Fragment } from "react";
import type { Product } from "@/content/products";
import type { Dictionary, Locale } from "@/content/types";
import { Arrow } from "./icons";

export function ProductCard({ product, locale, content: c }: { product: Product; locale: Locale; content: Dictionary["products"] }) {
  const website = product.website?.[locale];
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
    <fieldset className="project-visual product-gallery">
      <legend className="sr-only">{product.name} · {c.examples}</legend>
      {product.examples.map((example, index) => {
        const src = example.src[locale];
        const caption = example.caption[locale];
        const id = `${product.slug}-example-${index}`;
        const preview = <>
          <Image src={src} alt={example.alt[locale]} width={1586} height={992} />
          <span className="product-caption">
            {caption}
            {website && <span>{new URL(website.href).hostname} <Arrow diagonal /></span>}
          </span>
        </>;
        return <Fragment key={src}>
          <label className="product-option">
            <input className="sr-only" type="radio" name={`${product.slug}-example`}
              value={index} defaultChecked={index === 0} aria-controls={id} />
            {example.label[locale]}
          </label>
          <div className="product-example" id={id}>
            <a className="product-expand" href={src} title={c.enlarge} aria-label={`${c.enlarge} · ${caption}`}
              target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
              </svg>
            </a>
            {website ? <a className="product-visual" href={website.href} aria-label={`${website.label} · ${caption}`}
              target="_blank" rel="noopener noreferrer">{preview}</a> : preview}
          </div>
        </Fragment>;
      })}
    </fieldset>
  </article>;
}
