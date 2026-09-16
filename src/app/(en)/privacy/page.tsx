import { PrivacyPage } from "@/components/privacy-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", true);
export default function Page() { return <PrivacyPage locale="en"/>; }
