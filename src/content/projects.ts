import type { Localized } from "./types";

export interface Project {
  slug: string;
  name: Localized<string>;
  category: Localized<string>;
  shortDescription: Localized<string>;
  platform: Localized<string>;
  technology: string[];
  visual: "consumer" | "platform" | { src: string; alt: Localized<string> };
  caseStudyUrl: string | null;
  isConcept: boolean;
}

// Capability concepts, not client work. Replace or extend with verified projects.
export const projects: Project[] = [
  { slug: "everyday-experiences", name: { en: "Everyday, made easier.", tr: "Günlük hayatı kolaylaştıran ürünler." }, category: { en: "Consumer & mobile", tr: "Tüketici ürünleri ve mobil" }, shortDescription: { en: "Focused experiences. Natural interactions. Less between a person and what they want to do.", tr: "Odaklı deneyimler, doğal etkileşimler. İnsanla yapmak istediği şey arasındaki engelleri kaldıran uygulamalar." }, platform: { en: "Mobile & web", tr: "Mobil ve web" }, technology: [], visual: "consumer", caseStudyUrl: null, isConcept: true },
  { slug: "connected-operations", name: { en: "Complexity, brought together.", tr: "Karmaşık işlere sade çözümler." }, category: { en: "B2B SaaS & platforms", tr: "B2B SaaS ve platformlar" }, shortDescription: { en: "Connected workflows and considered interfaces that help businesses get on with their work.", tr: "İşletmelerin işine odaklanmasını sağlayan, birbirine bağlı süreçler ve özenle tasarlanmış arayüzler." }, platform: { en: "Web platforms", tr: "Web platformları" }, technology: [], visual: "platform", caseStudyUrl: null, isConcept: true },
];
