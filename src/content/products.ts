import type { Localized } from "./types";

export interface Product {
  name: string;
  slug: string;
  status: "coming-soon" | "available";
  releaseStatus: Localized<string>;
  category: Localized<string>;
  shortDescription: Localized<string>;
  tagline: Localized<string>;
  visual: "arcveni" | { src: string; alt: Localized<string> };
  websiteUrl: string | null;
  detail: Localized<string>;
}

export const products: Product[] = [{
  name: "Arcveni", slug: "arcveni", status: "coming-soon",
  releaseStatus: { en: "Coming soon", tr: "Yakında" },
  category: { en: "Business software / ERP", tr: "İş yönetimi / ERP" },
  tagline: { en: "Your business.\nA little simpler.", tr: "İşlerinizi yönetmenin\ndaha sade yolu." },
  shortDescription: { en: "Your everyday operations, together in one clear workspace. Business management without the unnecessary complexity.", tr: "İşletmenizin günlük işlerini tek, anlaşılır bir çalışma alanında bir araya getirir. Gereksiz karmaşıklık olmadan." },
  visual: "arcveni", websiteUrl: null,
  detail: { en: "Arcveni is a business management application being developed by MITHCORE for small and growing businesses. The interface shown is a design concept with sample data, not a released product or a confirmed feature list.", tr: "Arcveni, küçük ve büyüyen işletmeler için MITHCORE tarafından geliştirilen bir iş yönetimi uygulamasıdır. Gösterilen arayüz örnek veriler içeren bir tasarım konseptidir; yayımlanmış bir ürün veya kesinleşmiş bir özellik listesi değildir." },
}];
