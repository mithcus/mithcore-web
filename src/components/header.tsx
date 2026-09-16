"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { homePath, privacyPath } from "@/content";
import { Arrow, CoreMark } from "./icons";

export function LanguageSwitch({ locale, label, privacy = false }: { locale: Locale; label: string; privacy?: boolean }) {
  const path = privacy ? privacyPath : homePath;
  return <div className="language-switch" aria-label={label}>
    {(["en", "tr"] as const).map((lang, i) => <span key={lang}>{i > 0 && <span className="language-divider" aria-hidden="true">/</span>}<a href={path(lang)} hrefLang={lang} lang={lang} aria-current={locale === lang ? "page" : undefined} onClick={(event) => { if (!privacy && window.location.hash) event.currentTarget.href = path(lang) + window.location.hash; }}>{lang.toUpperCase()}</a></span>)}
  </div>;
}

export function Header({ locale, content, privacy = false }: { locale: Locale; content: Dictionary["nav"]; privacy?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const base = homePath(locale);
  const items = [{ id: "products", label: content.products }, { id: "work", label: content.work }, { id: "expertise", label: content.expertise }, { id: "about", label: content.about }];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (event.key === "Tab") {
        const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>("a");
        if (!links?.length) return;
        if (event.shiftKey && document.activeElement === links[0]) { event.preventDefault(); toggleRef.current?.focus(); }
        else if (!event.shiftKey && document.activeElement === links[links.length - 1]) { event.preventDefault(); toggleRef.current?.focus(); }
        else if (document.activeElement === toggleRef.current) { event.preventDefault(); (event.shiftKey ? links[links.length - 1] : links[0]).focus(); }
      }
    };
    const media = window.matchMedia("(min-width: 901px)");
    const onResize = () => { if (media.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", onKey); media.removeEventListener("change", onResize); };
  }, [open]);

  return <>
    <a className="skip-link" href="#main">{content.skip}</a>
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href={base} aria-label={content.home}><CoreMark /><span>mithcore</span></Link>
        <nav className="desktop-nav" aria-label={content.label}>{items.map(item => <a key={item.id} href={`${base}#${item.id}`}>{item.label}</a>)}</nav>
        <div className="header-actions"><LanguageSwitch locale={locale} label={content.language} privacy={privacy} /><a className="nav-contact" href={`${base}#contact`}>{content.contact}<Arrow diagonal /></a><button ref={toggleRef} className={`menu-toggle ${open ? "is-open" : ""}`} aria-label={open ? content.closeMenu : content.openMenu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span/><span/></button></div>
      </div>
      {open && <div className="mobile-menu" id="mobile-menu" ref={menuRef}><nav aria-label={content.label}>{[...items, { id: "contact", label: content.contact }].map((item, i) => <a key={item.id} href={`${base}#${item.id}`} onClick={() => setOpen(false)}><span className="mono">0{i + 1}</span>{item.label}<Arrow diagonal /></a>)}</nav><div className="mobile-menu-bottom"><CoreMark /><LanguageSwitch locale={locale} label={content.language} privacy={privacy} /></div></div>}
    </header>
  </>;
}
