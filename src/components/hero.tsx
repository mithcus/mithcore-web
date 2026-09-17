import type { Dictionary } from "@/content/types";
import { Arrow } from "./icons";

export function Hero({ content: c }: { content: Dictionary["hero"] }) {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">{c.eyebrow}</p>
      <h1 id="hero-title">{c.lineOne}<br /><span>{c.lineTwo}</span></h1>
      <p className="hero-description">{c.description}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#products">{c.primary}<Arrow /></a>
        <a className="button button-secondary" href="#contact">{c.secondary}<Arrow diagonal /></a>
      </div>
    </div>
    <div className="hero-art" aria-hidden="true">
      {/* Explicit responsive sources keep the static export independent of an image service. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/core-sculpture.webp"
        srcSet="/brand/core-sculpture-640.webp 640w, /brand/core-sculpture-960.webp 960w, /brand/core-sculpture.webp 1254w"
        sizes="(max-width: 700px) 92vw, (max-width: 1000px) 44vw, 640px"
        width={1254} height={1254} alt="" loading="eager" fetchPriority="high" decoding="async" />
    </div>
    <div className="hero-bottom">
      <ul className="hero-disciplines">{c.disciplines.map(item => <li key={item}>{item}</li>)}</ul>
      <p>{c.visualCaption}</p>
    </div>
  </section>;
}
