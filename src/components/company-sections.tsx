import Image from "next/image";
import type { Dictionary, Locale } from "@/content/types";
import { siteConfig, socialLinks } from "@/lib/site-config";
import { Arrow } from "./icons";
import { SectionHeading } from "./section-heading";
import { CoreFramework } from "./core-framework";

export function ReferencesSection({ locale, label, content: c }: {
  locale: Locale; label: string; content: Dictionary["reference"];
}) {
  return <section className="section references-section shell" id="references" aria-labelledby="references-title">
    <a className="reference-project" href={`https://www.denizbebe.com/${locale}`}
      target="_blank" rel="noopener noreferrer" aria-labelledby="reference-name reference-domain">
      <div className="reference-copy">
        <div className="reference-meta eyebrow">
          <h2 id="references-title">{label}</h2>
          <span>{c.category}</span>
        </div>
        <h3 id="reference-name">Deniz Bebe</h3>
        <p>{c.description}</p>
        <span className="text-link" id="reference-domain">denizbebe.com<Arrow diagonal /></span>
      </div>
      <div className="reference-preview">
        <Image src={`/references/deniz-bebe-${locale}.webp`} alt={c.previewAlt} width={1280} height={800} />
      </div>
    </a>
  </section>;
}

export function FocusSection({ content: c }: { content: Dictionary["expertise"] }) {
  return <section className="focus-section section" id="expertise" aria-labelledby="focus-title">
    <span id="work" className="anchor-alias" aria-hidden="true" />
    <div className="shell">
      <SectionHeading id="focus-title" label={c.label} title={c.title} description={c.description} />
      <ol className="focus-grid">
        {c.areas.map((area, index) => <li className="focus-item" key={area.title}>
          <span className="focus-number" aria-hidden="true">0{index + 1}</span>
          <h3>{area.title}</h3><p>{area.description}</p>
        </li>)}
      </ol>
      <div className="capabilities"><p>{c.capabilitiesLabel}</p>
        <ul>{c.capabilities.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  </section>;
}

export function ProcessSection({ content: c }: { content: Dictionary["process"] }) {
  return <section className="section process-section shell" aria-labelledby="process-title">
    <SectionHeading id="process-title" label={c.label} title={c.title} />
    <ol className="process-grid">
      {c.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}
    </ol>
  </section>;
}

export function AboutSection({ content: c }: { content: Dictionary["about"] }) {
  return <section className="section about-section shell" id="about" aria-labelledby="about-title">
    <div className="about-visual" aria-hidden="true"><CoreFramework labels={c.disciplines} /></div>
    <div className="about-copy">
      <p className="eyebrow">{c.label}</p><h2 id="about-title">{c.title}</h2>
      <p>{c.description}</p><ul>{c.principles.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  </section>;
}

export function ContactSection({ content: c }: { content: Dictionary["contact"] }) {
  const email = siteConfig.contact.email;
  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="shell contact-inner">
      <div><p className="eyebrow">{c.label}</p><h2 id="contact-title">{c.lineOne}<br /><span>{c.lineTwo}</span></h2></div>
      <div className="contact-detail">
        <p>{c.description}</p>
        {email && <>
          <a className="button button-dark" href={`mailto:${email}?subject=${encodeURIComponent(c.subject)}`}>{c.email}<Arrow diagonal /></a>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        </>}
        {socialLinks.length > 0 && <nav className="social-links" aria-label={c.socials}>
          {socialLinks.map(link => <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}<Arrow diagonal /></a>)}
        </nav>}
      </div>
    </div>
  </section>;
}
