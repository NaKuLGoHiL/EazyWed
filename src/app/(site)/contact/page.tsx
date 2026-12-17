import type { Metadata } from "next";
import { contactPage } from "@/content/site";
import { PageHeading } from "@/components/ui";
import { RegistrationForm } from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with EazyWed Matrimonial Haven, Mumbai.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeading title={contactPage.title} subtitle={contactPage.subtitle} />
      <section className="bg-sand px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <RegistrationForm source="contact" />
        </div>
      </section>
    </>
  );
}
