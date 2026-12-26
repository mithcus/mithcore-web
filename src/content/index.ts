import { en } from "./en";
import { tr } from "./tr";
import type { Locale } from "./types";
export const dictionaries = { en, tr };
export const navigationIds = ["products", "expertise", "process", "about", "references"] as const;
export const allNavigationIds = [...navigationIds, "contact"] as const;
export const getDictionary = (locale: Locale) => dictionaries[locale];
export const homePath = (locale: Locale) => locale === "en" ? "/" : "/tr/";
export const privacyPath = (locale: Locale) => locale === "en" ? "/privacy/" : "/tr/gizlilik/";
