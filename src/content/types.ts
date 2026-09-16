export type Locale = "en" | "tr";
export type Localized<T> = Record<Locale, T>;

export interface Dictionary {
  meta: { title: string; description: string; socialAlt: string };
  nav: { products: string; work: string; expertise: string; about: string; contact: string; openMenu: string; closeMenu: string; label: string; language: string; home: string; skip: string };
  hero: { eyebrow: string; lineOne: string; lineTwo: string; description: string; primary: string; secondary: string; disciplines: string[]; visualLabel: string; visualCaption: string };
  products: { label: string; title: string; description: string; ownProduct: string; comingSoon: string; development: string; concept: string; detail: string; less: string };
  work: { label: string; title: string; description: string; concept: string; platform: string; technology: string; caseStudy: string };
  expertise: { label: string; title: string; areas: { title: string; description: string; icon: "consumer" | "business" | "mobile" }[]; capabilitiesLabel: string; capabilities: string[] };
  process: { label: string; title: string; steps: { title: string; description: string }[] };
  about: { label: string; title: string; description: string; principles: string[]; disciplines: string[] };
  contact: { label: string; lineOne: string; lineTwo: string; description: string; email: string; unavailable: string; socials: string; subject: string };
  footer: { descriptor: string; rights: string; privacy: string; back: string };
  mockup: { label: string; workspace: string; nav: string[]; greeting: string; overview: string; date: string; sales: string; expenses: string; cash: string; chart: string; chartDescription: string; months: string[]; transactions: string; columns: string[]; rows: { name: string; type: string; amount: string; status: string }[]; totalSales: string; settings: string; sample: string };
  privacy: { title: string; intro: string; blocks: { title: string; text: string }[] };
  notFound: { title: string; description: string; back: string };
}
