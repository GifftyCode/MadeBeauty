import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { terms } from "@/config/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: terms.intro,
};

export default function Page() {
  return <LegalPage document={terms} />;
}
