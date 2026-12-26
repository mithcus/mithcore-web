export type Locale = "en" | "tr";
export type Localized<T> = Record<Locale, T>;

export interface Dictionary {
  meta: { title: string; description: string; socialAlt: string };
  nav: { products: string; references: string; expertise: string; about: string; contact: string; openMenu: string; closeMenu: string; label: string; footerLabel: string; languageNames: Record<Locale, string>; language: string; home: string; skip: string };
  hero: { eyebrow: string; lineOne: string; lineTwo: string; description: string; primary: string; secondary: string };
  products: { label: string; ownProduct: string; concept: string; detail: string; collapse: string };
  reference: { category: string; description: string; previewAlt: string; newTab: string };
  expertise: { label: string; title: string; areas: { icon: "web" | "business" | "mobile"; title: string; description: string }[]; capabilitiesLabel: string; capabilities: string[] };
  process: { label: string; title: string; steps: { title: string; description: string }[] };
  about: { label: string; title: string; description: string; principles: string[]; disciplines: [string, string, string] };
  contact: { label: string; lineOne: string; lineTwo: string; description: string; email: string; copy: string; copied: string; copyFailed: string; socials: string; subject: string };
  footer: { descriptor: string; rights: string; privacy: string; back: string };
  mockup: { label: string; workspace: string; nav: string[]; greeting: string; overview: string; date: string; sales: string; expenses: string; cash: string; chart: string; ticks: string[]; months: string[]; inventory: string; stockStatus: string; transactions: string; columns: string[]; rows: { name: string; type: string; amount: number; status: string }[]; totalSales: string; settings: string; sample: string };
  privacy: { title: string; intro: string; blocks: { title: string; text: string }[] };
  notFound: { title: string; description: string; back: string };
}
