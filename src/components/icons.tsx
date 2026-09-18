import type { SVGProps } from "react";

export function Arrow({ diagonal = false, ...props }: SVGProps<SVGSVGElement> & { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function AreaIcon({ kind, ...props }: SVGProps<SVGSVGElement> & { kind: "grid" | "sales" | "products" | "box" | "people" | "settings" }) {
  const paths = {
    grid: <><rect x="5" y="5" width="9" height="9" rx="1.5"/><rect x="18" y="5" width="9" height="9" rx="1.5"/><rect x="5" y="18" width="9" height="9" rx="1.5"/><rect x="18" y="18" width="9" height="9" rx="1.5"/></>,
    sales: <><path d="M7 4h18v24l-4-2-5 2-5-2-4 2V4ZM12 11h8m-8 6h8"/></>,
    products: <><path d="M4 5h12l12 12-11 11L4 15V5Z"/><circle cx="10" cy="11" r="2"/></>,
    box: <><path d="m16 3 12 6v14l-12 6-12-6V9L16 3Zm0 12 12-6M16 15 4 9m12 6v14M10 6l12 6"/></>,
    people: <><circle cx="12" cy="10" r="5"/><path d="M3 28v-4a9 9 0 0 1 18 0v4M23 6a5 5 0 0 1 0 10m2 4a8 8 0 0 1 4 8"/></>,
    settings: <><circle cx="16" cy="16" r="5"/><path d="m13 3-1 4-4 2-4-1-2 5 3 3-1 4 2 4 4-1 3 3 1 4h5l1-4 4-2 4 1 2-5-3-3 1-4-2-4-4 1-3-3-1-4h-5Z"/></>,
  };
  return <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[kind]}</svg>;
}
