import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("tr");
export default function Page() { return <HomePage locale="tr"/>; }
