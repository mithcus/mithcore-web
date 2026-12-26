import type { SVGProps } from "react";
import type { Dictionary } from "@/content/types";

export function FocusIcon({ kind }: { kind: Dictionary["expertise"]["areas"][number]["icon"] }) {
  const shapes = {
    web: <><rect x="3" y="5" width="26" height="22" rx="3" /><path d="M3 12h26M8 8.5h1m3 0h1M9 17h10M9 21h6" /></>,
    business: <path d="m16 3 13 7-13 7-13-7 13-7ZM3 16l13 7 13-7M3 22l13 7 13-7" />,
    mobile: <><rect x="8" y="2" width="16" height="28" rx="3.5" /><path d="M14 6h4m-4 20h4" /></>,
  };
  return <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[kind]}</svg>;
}

export function Arrow({ diagonal = false, ...props }: SVGProps<SVGSVGElement> & { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
