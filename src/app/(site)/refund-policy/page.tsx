import type { Metadata } from "next";
import { refundPolicy } from "@/content/legal";
import { LegalContent } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: refundPolicy.title,
  description: refundPolicy.description,
};

export default function Page() {
  return <LegalContent page={refundPolicy} />;
}
