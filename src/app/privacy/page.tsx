import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { privacyPolicy } from "@/config/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacyPolicy.intro,
};

export default function Page() {
  return <LegalPage document={privacyPolicy} />;
}
