import type { Metadata } from "next";
import { termsAndConditions } from "@/content/legal";
import { LegalContent } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: termsAndConditions.title,
  description: termsAndConditions.description,
};

export default function Page() {
  return <LegalContent page={termsAndConditions} />;
}
