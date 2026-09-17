import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";
import { homePath, privacyPath } from "@/content";
import { Arrow } from "./icons";
import { Brand } from "./brand";
import { LanguageSwitch } from "./language-switch";

export function Footer({ locale, content: c, privacy = false }: {
  locale: Locale; content: Dictionary; privacy?: boolean;
}) {
  return <footer className="site-footer shell">
    <div className="footer-top">
      <div><Brand locale={locale} label={c.nav.home} /><p>{c.footer.descriptor}</p></div>
      <nav aria-label={c.nav.footerLabel}>
        {(["products", "expertise", "about", "contact"] as const).map(id => (
          <a key={id} href={`${homePath(locale)}#${id}`}>{c.nav[id]}</a>
        ))}
      </nav>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} MITHCORE. {c.footer.rights}</span>
      <div>
        <Link href={privacyPath(locale)}>{c.footer.privacy}</Link>
        <LanguageSwitch locale={locale} content={c.nav} privacy={privacy} />
        <a className="back-top" href="#top" aria-label={c.footer.back}><Arrow /></a>
      </div>
    </div>
  </footer>;
}
