import type { Dictionary } from "./types";

export const tr: Dictionary = {
  meta: { title: "MITHCORE — Dijital Ürünler ve Yazılım", description: "MITHCORE; tüketici uygulamaları, B2B SaaS, mobil uygulamalar ve kendi dijital ürünlerini tasarlar ve geliştirir. Yakında kullanıma sunulacak Arcveni ile tanışın.", socialAlt: "MITHCORE — Fayda sağlayan yazılım. Her adımında özen. Tüketici ürünleri, B2B SaaS, Mobil." },
  nav: { products: "Ürünler", references: "Referanslar", expertise: "Uzmanlık", about: "Hakkımızda", contact: "Konuşalım", openMenu: "Menüyü aç", closeMenu: "Menüyü kapat", label: "Ana gezinme", footerLabel: "Alt menü", languageNames: { en: "İngilizce", tr: "Türkçe" }, language: "Dil seçimi", home: "MITHCORE ana sayfa", skip: "İçeriğe geç" },
  hero: {
    eyebrow: "ÜRÜN · TASARIM · MÜHENDİSLİK",
    lineOne: "Fayda sağlayan yazılım.", lineTwo: "Her adımında özen.",
    description: "İşletmeler ve bireyler için web ve mobil uygulamalar tasarlıyor, geliştiriyor ve yayına alıyoruz.",
    primary: "Projeleri görün", secondary: "Bize ulaşın",
  },
  products: {
    label: "Ürünlerimiz", ownProduct: "MITHCORE ürünü", concept: "Geliştirme önizlemesi · Örnek veriler",
    detail: "Ayrıntıları göster", collapse: "Ayrıntıları gizle",
  },
  reference: {
    category: "B2B e-ticaret",
    description: "Deniz Bebe, bebek ve çocuk giyimi satan mağazalar için bir toptan alışveriş platformudur. Onaylı bayiler paket içeriklerini inceleyebilir, toptan fiyatları görebilir ve site üzerinden sipariş verebilir.",
    newTab: "Yeni sekmede açılır",
    previewAlt: "Deniz Bebe ana sayfasında yeni sezon koleksiyonu ve ürün kategorileri",
  },
  expertise: {
    label: "UZMANLIK", title: "Neler geliştiriyoruz?",
    areas: [
      { icon: "web", title: "Tüketici ürünleri", description: "İnsanların aradıklarını bulmasına, seçenekleri karşılaştırmasına ve karar vermesine yardımcı olan web uygulamaları." },
      { icon: "business", title: "B2B SaaS", description: "Bayilerin sipariş verdiği, ekiplerin satış ve stok takibi yaptığı iş platformları." },
      { icon: "mobile", title: "Mobil uygulamalar", description: "Ürün aramadan sipariş takibine, günlük işleri telefonda birkaç adımda tamamlamayı sağlayan uygulamalar." },
    ],
    capabilitiesLabel: "Çalışma alanlarımız",
    capabilities: ["Ürün stratejisi", "UX / UI tasarımı", "Web uygulamaları", "Mobil geliştirme", "Backend sistemleri", "Entegrasyonlar"],
  },
  process: { label: "NASIL ÇALIŞIYORUZ", title: "Fikirden çalışan ürüne", steps: [
    { title: "Anlıyoruz", description: "Ürünü kimlerin kullanacağını ve hangi sorunu çözeceğimizi belirliyoruz." },
    { title: "Tasarlıyoruz", description: "Kullanıcının izleyeceği adımları ve her adımda göreceği ekranı tasarlıyoruz." },
    { title: "Geliştiriyoruz", description: "Arayüzü ve altyapıyı geliştiriyor, test edip yayına alıyoruz." },
    { title: "İyileştiriyoruz", description: "Kullanıcı geri bildirimlerine göre bir sonraki sürümü planlıyoruz." },
  ] },
  about: { label: "MITHCORE HAKKINDA", title: "İyi yazılım,\niyi düşünmekle başlar.", description: "MITHCORE’da ürün tasarımını ve yazılım geliştirmeyi birlikte ele alıyoruz. Hem kendi yazılımlarımızı geliştiriyor hem de iş ortaklarımızın fikirlerini hayata geçiriyoruz.", principles: ["Önce ihtiyaç, sonra özellik.", "Karmaşıklık yerine açıklık.", "Her ayrıntıda kalite."], disciplines: ["Ürün", "Tasarım", "Mühendislik"] },
  contact: {
    label: "İLETİŞİM", lineOne: "Aklınızda bir ürün mü var?", lineTwo: "Birlikte geliştirelim.",
    description: "Kimin için ne geliştirmek istediğinizi birkaç cümleyle anlatın. İlk adımı birlikte belirleyelim.",
    email: "E-posta gönderin", copy: "E-posta adresini kopyala", copied: "Adres kopyalandı", copyFailed: "Adres kopyalanamadı. Adresi seçip kopyalayabilirsiniz.",
    socials: "MITHCORE’u takip edin", subject: "Bir ürün fikrini konuşalım",
  },
  footer: { descriptor: "Tüketici ürünleri · B2B SaaS · Mobil", rights: "Tüm hakları saklıdır.", privacy: "Gizlilik", back: "Başa dön" },
  mockup: { label: "Örnek verilerle Arcveni işletme özeti geliştirme önizlemesi", workspace: "Çalışma alanım", nav: ["Genel bakış", "Satışlar", "Ürünler", "Stok", "Müşteriler"], greeting: "Günlük işlerinize genel bakış.", overview: "İşletme özeti", date: "Eylül 2026", sales: "Toplam satış", expenses: "Giderler", cash: "Nakit bakiyesi", chart: "Nakit akışı", ticks: ["80 bin", "40 bin", "0"], months: ["Nis", "May", "Haz", "Tem", "Ağu", "Eyl"], inventory: "Stok durumu", stockStatus: "Azalan ürünleri gözden geçirin", transactions: "Son işlemler", columns: ["İşlem", "Tutar", "Durum"], rows: [
    { name: "Fatura #1042", type: "Satış faturası", amount: 12450, status: "Ödendi" },
    { name: "Ofis malzemeleri", type: "İşletme gideri", amount: 2180, status: "Kaydedildi" },
    { name: "Fatura #1041", type: "Satış faturası", amount: 8750, status: "Bekliyor" },
  ], totalSales: "Gelir", settings: "Ayarlar", sample: "ÖRNEK ÇALIŞMA ALANI" },
  privacy: { title: "Gizlilik", intro: "Sade bir web sitesi, açık bir gizlilik yaklaşımı.", blocks: [
    { title: "Web sitesi verileri", text: "Bu web sitesinde analiz araçları, reklam takipçileri veya iletişim formu bulunmaz. Site, uygulama çerezi kullanmaz ve tarayıcınızda kişisel bilgi saklamaz. Yazı tipleri ve görseller siteyle birlikte sunulur." },
    { title: "Barındırma", text: "Barındırma sağlayıcısı, siteyi sunmak ve güvenliğini sağlamak için IP adresi ve tarayıcı bilgisi gibi teknik istek verilerini işleyebilir. Özel önizleme erişimi, barındırma sağlayıcısının yönettiği bir oturum açma işlemi gerektirebilir." },
    { title: "İletişim ve dış bağlantılar", text: "MITHCORE ile e-posta yoluyla iletişime geçtiğinizde, iletiniz e-posta hizmetiniz tarafından işlenir. Referans ve sosyal medya bağlantıları sizi kendi gizlilik politikaları olan sitelere yönlendirir." },
  ] },
  notFound: { title: "Bu sayfa burada değil.", description: "Sizi yeniden doğru yere götürelim.", back: "MITHCORE’a dön" },
};
