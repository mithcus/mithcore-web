import type { Localized } from "./types";

interface ProductExample {
  label: Localized<string>;
  caption: Localized<string>;
  src: Localized<string>;
  alt: Localized<string>;
}

export interface Product {
  name: string;
  slug: string;
  status: "coming-soon" | "available";
  releaseStatus: Localized<string>;
  category: Localized<string>;
  shortDescription: Localized<string>;
  examples: [ProductExample, ...ProductExample[]];
  website: Localized<{ href: string; label: string }> | null;
  detail: Localized<string>;
}

export const products: Product[] = [{
  name: "Arcveni", slug: "arcveni", status: "coming-soon",
  releaseStatus: { en: "Coming soon", tr: "Yakında" },
  category: { en: "Windows app", tr: "Windows uygulaması" },
  shortDescription: {
    en: "We’re building Arcveni so wholesalers and retailers can track sales, stock and customer balances even when they’re offline.",
    tr: "Arcveni ile toptancılar ve perakendeciler satışlarını, stoklarını ve cari hesaplarını internet bağlantısı olmadan da takip edebilir.",
  },
  examples: [
    {
      label: { en: "Wholesale", tr: "Toptan" },
      caption: { en: "Tableware wholesaler", tr: "Züccaciye toptancısı" },
      src: { en: "/products/arcveni-wholesale-en.webp", tr: "/products/arcveni-wholesale-tr.webp" },
      alt: {
        en: "Sample Arcveni dashboard showing weekly sales and low stock of ceramic mugs, coffee cups and dinner plates.",
        tr: "Arcveni örnek ekranında haftalık satışlar ve stoğu azalan seramik kupa, kahve fincanı ve servis tabağı.",
      },
    },
    {
      label: { en: "Retail", tr: "Perakende" },
      caption: { en: "Children’s clothing store", tr: "Çocuk giyim mağazası" },
      src: { en: "/products/arcveni-retail-en.webp", tr: "/products/arcveni-retail-tr.webp" },
      alt: {
        en: "Sample Arcveni dashboard showing weekly sales and low stock of floral dresses, striped T-shirts and denim overalls.",
        tr: "Arcveni örnek ekranında haftalık satışlar ve stoğu azalan çiçekli elbise, çizgili tişört ve kot tulum.",
      },
    },
  ],
  website: {
    tr: { href: "https://arcveni.com/", label: "Arcveni’yi inceleyin (yeni sekmede açılır)" },
    en: { href: "https://arcveni.com/en/", label: "Explore Arcveni (opens in a new tab)" },
  },
  detail: {
    en: "Saving a sale updates stock and records the payment. For wholesale orders, Arcveni tracks the amount still owed. For retail sales paid in full, you can skip creating a customer account.",
    tr: "Satışı kaydettiğinizde Arcveni stoğu günceller ve tahsilatı kaydeder. Vadeli satışta kalan tutarı müşterinin cari hesabına işler. Peşin satışta müşteri kartı açmanız gerekmez.",
  },
}];
