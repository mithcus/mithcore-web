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

export function LanguageSwitch({ locale, content, privacy = false }: {
  locale: Locale; content: Dictionary["nav"]; privacy?: boolean;
}) {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const path = privacy ? privacyPath : homePath;
  return <nav className="language-switch" aria-label={content.language}>
    {(["en", "tr"] as const).map(language => (
      <a key={language} href={path(language) + (privacy ? "" : hash)}
        hrefLang={language} aria-label={content.languageNames[language]}
        aria-current={locale === language ? "page" : undefined}>
        {language.toUpperCase()}
      </a>
    ))}
  </nav>;
}
