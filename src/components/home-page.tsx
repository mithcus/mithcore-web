import { getDictionary } from "@/content";
import { products } from "@/content/products";
import type { Locale } from "@/content/types";
import { siteConfig, socialLinks } from "@/lib/site-config";
import { Header } from "./header";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { ProductCard } from "./product-card";
import { SectionHeading } from "./section-heading";
import { ReferencesSection, FocusSection, ProcessSection, AboutSection, ContactSection } from "./company-sections";

export function HomePage({ locale }: { locale: Locale }) {
  const c = getDictionary(locale);
  const organization = {
    "@context": "https://schema.org", "@type": "Organization",
    name: siteConfig.name, url: siteConfig.url,
    logo: `${siteConfig.url}/brand/mithcore-wordmark.svg`, description: c.meta.description,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(socialLinks.length ? { sameAs: socialLinks.map(link => link.url) } : {}),
  };
  return <div id="top" className={`site locale-${locale}`}>
    <Header locale={locale} content={c.nav} />
    <main id="main" tabIndex={-1}>
      <Hero content={c.hero} />
      <section className="section products-section shell" id="products" aria-labelledby="products-title">
        <SectionHeading id="products-title" label={c.products.label} title={c.products.title} description={c.products.description} />
        <div className="products-list">{products.map(product => <ProductCard key={product.slug} product={product} locale={locale} content={c} />)}</div>
      </section>
      <ReferencesSection locale={locale} label={c.nav.references} content={c.reference} />
      <FocusSection content={c.expertise} />
      <ProcessSection content={c.process} />
      <AboutSection content={c.about} />
      <ContactSection content={c.contact} />
    </main>
    <Footer locale={locale} content={c} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
  </div>;
}
