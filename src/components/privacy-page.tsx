import { getDictionary } from "@/content";
import type { Locale } from "@/content/types";
import { Header } from "./header";
import { Footer } from "./footer";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const c = getDictionary(locale);
  return <div id="top"><Header locale={locale} content={c.nav} privacy/><main tabIndex={-1} id="main" className="privacy-page shell"><p className="eyebrow">MITHCORE</p><h1>{c.privacy.title}</h1><p className="privacy-intro">{c.privacy.intro}</p>{c.privacy.blocks.map(block=><section key={block.title}><h2>{block.title}</h2><p>{block.text}</p></section>)}</main><Footer locale={locale} content={c} privacy/></div>;
}
