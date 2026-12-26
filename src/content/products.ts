import type { Localized } from "./types";

export interface Product {
  name: string;
  slug: string;
  status: "coming-soon" | "available";
  releaseStatus: Localized<string>;
  category: Localized<string>;
  shortDescription: Localized<string>;
  visual: "arcveni" | { src: string; alt: Localized<string> };
  websiteUrl: string | null;
  detail: Localized<string>;
}

export const products: Product[] = [{
  name: "Arcveni", slug: "arcveni", status: "coming-soon",
  releaseStatus: { en: "Coming soon", tr: "Yakında" },
  category: { en: "ERP software", tr: "İş yönetimi / ERP" },
  shortDescription: {
    en: "We’re building Arcveni so small businesses can track sales, manage stock and keep customer records in one place.",
    tr: "Küçük işletmelerin satışlarını, stoklarını ve müşteri kayıtlarını tek bir yerden yönetebilmesi için Arcveni’yi geliştiriyoruz.",
  },
  visual: "arcveni", websiteUrl: null,
  detail: {
    en: "The expanded preview shows how stock alerts and recent transactions could appear alongside cash flow. The figures are examples and the design may change before launch.",
    tr: "Genişletilmiş önizlemede nakit akışının yanında stok uyarılarını ve son işlemleri görebilirsiniz. Veriler örnektir. Tasarım ve özellikler yayına kadar değişebilir.",
  },
}];
