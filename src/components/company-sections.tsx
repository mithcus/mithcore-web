import type { Dictionary } from "@/content/types";
import { siteConfig, socialLinks } from "@/lib/site-config";
import { Arrow } from "./icons";
import { SectionHeading } from "./section-heading";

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
    <div className="about-visual" aria-hidden="true"><div className="discipline-diagram">
      <div className="diagram-ring ring-one" /><div className="diagram-ring ring-two" /><div className="diagram-ring ring-three" />
      {c.disciplines.map((item, index) => <span key={item} className={`diagram-label label-${index}`}>{item}</span>)}
    </div></div>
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
        {email ? <>
          <a className="button button-dark" href={`mailto:${email}?subject=${encodeURIComponent(c.subject)}`}>{c.email}<Arrow diagonal /></a>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        </> : <p className="contact-unavailable">{c.unavailable}</p>}
        {socialLinks.length > 0 && <nav className="social-links" aria-label={c.socials}>
          {socialLinks.map(link => <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}<Arrow diagonal /></a>)}
        </nav>}
      </div>
    </div>
  </section>;
}
