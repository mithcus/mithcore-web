import type { Localized } from "./types";

type ProductImage = { src: Localized<string>; width: number; height: number };

export interface Product {
  name: string;
  slug: string;
  status: "coming-soon" | "available";
  releaseStatus: Localized<string>;
  category: Localized<string>;
  shortDescription: Localized<string>;
  visual: { desktop: ProductImage; mobile?: ProductImage; alt: Localized<string> };
  website: Localized<{ href: string; label: string }> | null;
  detail: Localized<string>;
}

export const products: Product[] = [{
  name: "Arcveni", slug: "arcveni", status: "coming-soon",
  releaseStatus: { en: "Coming soon", tr: "Yakında" },
  category: { en: "Windows app", tr: "Windows uygulaması" },
  shortDescription: {
    en: "We’re building Arcveni so textile wholesalers can track sales, stock and customer balances even when they’re offline.",
    tr: "Tekstil toptancılarının satış, stok ve cari hesaplarını internet bağlantısı olmadan da takip edebilmesi için Arcveni’yi geliştiriyoruz.",
  },
  visual: {
    desktop: {
      src: { en: "/products/arcveni-en.webp", tr: "/products/arcveni-tr.webp" },
      width: 1200, height: 630,
    },
    mobile: {
      src: { en: "/products/arcveni-mobile-en.webp", tr: "/products/arcveni-mobile-tr.webp" },
      width: 780, height: 1000,
    },
    alt: {
      en: "Scan the pack. Let Arcveni count the pieces. A bundle of baby bodysuits with a barcode label showing 12 pieces.",
      tr: "Paketi okutun, adedi Arcveni hesaplasın. Barkod etiketinde 12 adet yazan bir bebek zıbını paketi.",
    },
  },
  website: {
    tr: { href: "https://arcveni.com/", label: "Arcveni’yi inceleyin (yeni sekmede açılır)" },
    en: { href: "https://arcveni.com/en/", label: "Explore Arcveni (opens in a new tab)" },
  },
  detail: {
    en: "Scan the barcode on a 12-piece pack once to add all 12 items to the sale. When you save the sale, Arcveni deducts 12 items from stock and adds any unpaid amount to the customer’s balance.",
    tr: "12’li paketin barkodunu bir kez okuttuğunuzda Arcveni satışa 12 adet ekler. Satışı kaydettiğinizde stoktan 12 adet düşer ve ödenmeyen tutar müşterinin cari hesabına işlenir.",
  },
}];
