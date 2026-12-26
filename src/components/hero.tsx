import type { Dictionary } from "@/content/types";
import { Arrow } from "./icons";

export function Hero({ content: c }: { content: Dictionary["hero"] }) {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">{c.eyebrow}</p>
      <h1 id="hero-title">{c.lineOne}<br /><span>{c.lineTwo}</span></h1>
      <p className="hero-description">{c.description}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#references">{c.primary}<Arrow /></a>
        <a className="text-link" href="#contact">{c.secondary}<Arrow diagonal /></a>
      </div>
    </div>
    <div className="hero-art" aria-hidden="true">
      {/* Explicit responsive sources keep the static export independent of an image service. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/core-sculpture.webp"
        srcSet="/brand/core-sculpture-640.webp 640w, /brand/core-sculpture-960.webp 960w, /brand/core-sculpture.webp 1254w"
        sizes="(max-width: 700px) min(80vw, 340px), (max-width: 1250px) 46vw, 580px"
        width={1254} height={1254} alt="" loading="eager" fetchPriority="high" decoding="async" />
    </div>
  </section>;
}
