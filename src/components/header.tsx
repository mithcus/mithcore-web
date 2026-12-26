"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { allNavigationIds, homePath, navigationIds } from "@/content";
import { Arrow } from "./icons";
import { Brand } from "./brand";
import { LanguageSwitch } from "./language-switch";

export function Header({ locale, content, privacy = false }: {
  locale: Locale; content: Dictionary["nav"]; privacy?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>();
  const menuRef = useRef<HTMLDialogElement>(null);
  const base = homePath(locale);

  useEffect(() => {
    if (privacy) return;
    const sections = allNavigationIds.map(id => document.getElementById(id)).reverse();
    // Track section starts, including when the product disclosure changes the layout.
    function syncSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd) {
        // On tall screens multiple links can land at the same scroll position.
        const target = sections.find(el => el && window.location.hash === `#${el.id}`);
        const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        setCurrent(target && target.getBoundingClientRect().top >= inset - 2 ? target.id : "contact");
        return;
      }
      const marker = Math.max(120, Math.min(window.innerHeight * 0.35, 280));
      const section = sections.find(el => el && el.getBoundingClientRect().top <= marker);
      setCurrent(section?.id ?? "");
    }
    const observer = new ResizeObserver(syncSection);
    observer.observe(document.body);
    window.addEventListener("hashchange", syncSection);
    window.addEventListener("scroll", syncSection, { passive: true });
    window.addEventListener("resize", syncSection);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncSection);
      window.removeEventListener("scroll", syncSection);
      window.removeEventListener("resize", syncSection);
    };
  }, [privacy]);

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
          {navigationIds.map(id => <a key={id} href={`${base}#${id}`} aria-current={current === id ? "location" : undefined}>{content[id]}</a>)}
        </nav>
        <div className="header-actions">
          <LanguageSwitch locale={locale} content={content} privacy={privacy} section={current} />
          <a className="button nav-contact" href={`${base}#contact`} aria-current={current === "contact" ? "location" : undefined}>{content.contact}<Arrow diagonal /></a>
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
          {allNavigationIds.map(id => (
            <a key={id} href={`${base}#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => menuRef.current?.close()}>
              {content[id]}<Arrow diagonal />
            </a>
          ))}
        </nav>
        <LanguageSwitch locale={locale} content={content} privacy={privacy} section={current} />
      </dialog>
    </header>
  </>;
}
