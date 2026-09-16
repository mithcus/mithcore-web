import Link from "next/link";
import type { Dictionary, Locale } from "@/content/types";
import { homePath, privacyPath } from "@/content";
import { CoreMark, Arrow } from "./icons";
import { LanguageSwitch } from "./header";

export function Footer({ locale, content: c, privacy = false }: { locale: Locale; content: Dictionary; privacy?: boolean }) {
  return <footer className="site-footer shell"><div className="footer-top"><div><Link className="wordmark" href={homePath(locale)} aria-label={c.nav.home}><CoreMark/><span>mithcore</span></Link><p>{c.footer.descriptor}</p></div><nav aria-label={c.nav.label}>{(["products", "work", "expertise", "about", "contact"] as const).map(id => <a key={id} href={`${homePath(locale)}#${id}`}>{c.nav[id]}</a>)}</nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Mithcore. {c.footer.rights}</span><div><Link href={privacyPath(locale)}>{c.footer.privacy}</Link><LanguageSwitch locale={locale} label={c.nav.language} privacy={privacy}/><a className="back-top" href="#top" aria-label={c.footer.back}><Arrow/></a></div></div></footer>;
}
