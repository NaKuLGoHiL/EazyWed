import type { Metadata } from "next";
import { privacyPolicy } from "@/content/legal";
import { LegalContent } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.description,
};

export default function Page() {
  return <LegalContent page={privacyPolicy} />;
}
