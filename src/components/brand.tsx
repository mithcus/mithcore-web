import Image from "next/image";
import Link from "next/link";
import { homePath } from "@/content";
import type { Locale } from "@/content/types";
import { brandAsset } from "@/lib/brand-assets";

/** The wordmark is the primary identity; no separate symbol is added. */
export function Brand({ locale, label, onClick }: {
  locale: Locale; label: string; onClick?: () => void;
}) {
  return <Link href={homePath(locale)} className="brand" aria-label={label} onClick={onClick}>
    <Image src={brandAsset("/brand/mithcore-wordmark.svg")} alt="MITHCORE" width={207} height={30} preload />
  </Link>;
}
