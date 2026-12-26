"use client";

import { useSyncExternalStore } from "react";
import { homePath, privacyPath } from "@/content";
import type { Dictionary, Locale } from "@/content/types";

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
const getHash = () => window.location.hash;
const getServerHash = () => "";

export function LanguageSwitch({ locale, content, privacy = false, section }: {
  locale: Locale; content: Dictionary["nav"]; privacy?: boolean; section?: string;
}) {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const path = privacy ? privacyPath : homePath;
  // Keep direct links to a product or legacy anchor while its section is visible.
  const keepHash = section === undefined || (hash === "#work" && section === "expertise")
    || (hash === "#arcveni" && section === "products");
  const fragment = keepHash ? hash : section ? `#${section}` : "";
  return <nav className="language-switch" aria-label={content.language}>
    {(["en", "tr"] as const).map(language => (
      <a key={language} href={path(language) + (privacy ? "" : fragment)}
        hrefLang={language}
        aria-current={locale === language ? "page" : undefined}>
        {language.toUpperCase()}<span className="sr-only"> ({content.languageNames[language]})</span>
      </a>
    ))}
  </nav>;
}
