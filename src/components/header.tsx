"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { homePath } from "@/content";
import { Arrow } from "./icons";
import { Brand } from "./brand";
import { LanguageSwitch } from "./language-switch";

const navigationIds = ["products", "expertise", "about"] as const;

export function Header({ locale, content, privacy = false }: {
  locale: Locale; content: Dictionary["nav"]; privacy?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const base = homePath(locale);

  // Native dialog handles focus containment, inert background, Escape, and focus return.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1001px)");
    const closeOnDesktop = () => { if (desktop.matches) menuRef.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function openMenu() {
    menuRef.current?.showModal();
    setOpen(true);
  }

  return <>
    <a className="skip-link" href="#main">{content.skip}</a>
    <header className="site-header">
      <div className="shell header-inner">
        <Brand locale={locale} label={content.home} />
        <nav className="desktop-nav" aria-label={content.label}>
          {navigationIds.map(id => <a key={id} href={`${base}#${id}`}>{content[id]}</a>)}
        </nav>
        <div className="header-actions">
          <LanguageSwitch locale={locale} content={content} privacy={privacy} />
          <a className="button nav-contact" href={`${base}#contact`}>{content.contact}<Arrow diagonal /></a>
          <button className="menu-toggle" aria-label={content.openMenu}
            aria-expanded={open} aria-controls="mobile-menu" onClick={openMenu}>
            <span /><span />
          </button>
        </div>
      </div>
      <dialog id="mobile-menu" className="mobile-menu" ref={menuRef}
        aria-label={content.label} onClose={() => setOpen(false)}>
        <div className="mobile-menu-header">
          <Brand locale={locale} label={content.home} onClick={() => menuRef.current?.close()} />
          <button className="menu-toggle is-open" aria-label={content.closeMenu}
            onClick={() => menuRef.current?.close()}><span /><span /></button>
        </div>
        <nav className="mobile-menu-links" aria-label={content.label}>
          {[...navigationIds, "contact" as const].map(id => (
            <a key={id} href={`${base}#${id}`} onClick={() => menuRef.current?.close()}>
              {content[id]}<Arrow diagonal />
            </a>
          ))}
        </nav>
        <LanguageSwitch locale={locale} content={content} privacy={privacy} />
      </dialog>
    </header>
  </>;
}
