import Image from "next/image";
import { getDictionary } from "@/content";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";
import { siteConfig, socialLinks } from "@/lib/site-config";
import { Header } from "./header";
import { Footer } from "./footer";
import { Arrow, AreaIcon, CoreMark } from "./icons";
import { ProductCard } from "./product-card";
import { ProjectCard } from "./project-card";

export function HomePage({ locale }: { locale: Locale }) {
  const c = getDictionary(locale);
  return <div id="top" className={`site locale-${locale}`}>
    <Header locale={locale} content={c.nav}/>
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span className="tiny-core"/>{c.hero.eyebrow}</p><h1 id="hero-title">{c.hero.lineOne}<br/><span>{c.hero.lineTwo}</span></h1><p className="hero-description">{c.hero.description}</p><div className="hero-actions"><a className="button button-primary" href="#products">{c.hero.primary}<Arrow/></a><a className="button button-text" href="#contact">{c.hero.secondary}<Arrow diagonal/></a></div></div>
        <div className="hero-art"><Image src="/brand/core-sculpture.webp" alt="" width={1254} height={1254} priority sizes="(max-width: 650px) 100vw, 52vw"/><div className="art-corner corner-tl"/><div className="art-corner corner-br"/><span className="art-index mono">M—01</span></div>
        <div className="hero-bottom"><div className="hero-disciplines">{c.hero.disciplines.map((item,i)=><span key={item}>{i > 0 && <i/>}{item}</span>)}</div><p>{c.hero.visualCaption}<span aria-hidden="true">↓</span></p></div>
      </section>
      <section className="section products-section shell" id="products" aria-labelledby="products-title"><div className="section-heading"><div><p className="eyebrow">{c.products.label}</p><h2 id="products-title">{c.products.title}</h2></div><p className="section-intro">{c.products.description}</p></div><div className="products-list">{products.map(product => <ProductCard key={product.slug} product={product} locale={locale} content={c}/>)}</div></section>
      <section className="section work-section shell" id="work" aria-labelledby="work-title"><div className="section-heading"><div><p className="eyebrow">{c.work.label}</p><h2 id="work-title">{c.work.title}</h2></div><p className="section-intro">{c.work.description}</p></div><div className="project-grid">{projects.map(project=><ProjectCard key={project.slug} project={project} locale={locale} content={c.work}/>)}</div></section>
      <section className="expertise-section section" id="expertise" aria-labelledby="expertise-title"><div className="shell"><p className="eyebrow">{c.expertise.label}</p><h2 id="expertise-title">{c.expertise.title}</h2><div className="expertise-grid">{c.expertise.areas.map((area,i)=><article className="expertise-item" key={area.icon}><div className="expertise-icon"><AreaIcon kind={area.icon}/><span className="mono">0{i+1}</span></div><h3>{area.title}</h3><p>{area.description}</p></article>)}</div><div className="capabilities"><p className="mono">{c.expertise.capabilitiesLabel}</p><ul>{c.expertise.capabilities.map(item=><li key={item}>{item}</li>)}</ul></div></div></section>
      <section className="section process-section shell" aria-labelledby="process-title"><div className="process-heading"><p className="eyebrow">{c.process.label}</p><h2 id="process-title">{c.process.title}</h2></div><ol className="process-grid">{c.process.steps.map((step,i)=><li key={step.title}><div className="step-line"><span className="step-number mono">0{i+1}</span><span className="step-connector"/>{i<3 && <Arrow/>}</div><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol></section>
      <section className="section about-section shell" id="about" aria-labelledby="about-title"><div className="about-visual" aria-hidden="true"><div className="discipline-diagram"><div className="diagram-ring ring-one"/><div className="diagram-ring ring-two"/><div className="diagram-ring ring-three"/><CoreMark className="diagram-core"/>{c.about.disciplines.map((item,i)=><span key={item} className={`diagram-label label-${i}`}>{item}</span>)}</div><span className="mono diagram-foot">MITHCORE / {c.hero.visualLabel}</span></div><div className="about-copy"><p className="eyebrow">{c.about.label}</p><h2 id="about-title">{c.about.title}</h2><p>{c.about.description}</p><ul>{c.about.principles.map(item=><li key={item}><span/> {item}</li>)}</ul></div></section>
      <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="shell contact-inner"><div><p className="eyebrow">{c.contact.label}</p><h2 id="contact-title">{c.contact.lineOne}<br/><span>{c.contact.lineTwo}</span></h2></div><div className="contact-detail"><p>{c.contact.description}</p>{siteConfig.contact.email ? <a className="button button-dark" href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(c.contact.subject)}`}>{c.contact.email}<Arrow diagonal/></a> : <p className="contact-unavailable">{c.contact.unavailable}</p>}{siteConfig.contact.email && <a className="contact-email" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>}{socialLinks.length > 0 && <div className="social-links" aria-label={c.contact.socials}>{socialLinks.map(link=><a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}<Arrow diagonal/></a>)}</div>}</div><CoreMark className="contact-core"/></div></section>
    </main>
    <Footer locale={locale} content={c}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, logo: `${siteConfig.url}/brand/icon.svg`, description: c.meta.description, ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}), ...(socialLinks.length ? { sameAs: socialLinks.map(link=>link.url) } : {}) }).replace(/</g,"\\u003c") }}/>
  </div>;
}
