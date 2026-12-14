import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { cookiePolicy } from "@/config/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: cookiePolicy.intro,
};

export default function Page() {
  return <LegalPage document={cookiePolicy} />;
}
