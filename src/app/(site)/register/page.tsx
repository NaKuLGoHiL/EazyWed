import type { Metadata } from "next";
import { registerPage } from "@/content/site";
import { PageHeading } from "@/components/ui";
import { RegistrationForm } from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "Register Now",
  description: "Register with EazyWed Matrimonial Haven and start your matchmaking journey.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHeading title={registerPage.title} subtitle={registerPage.subtitle} />
      <section className="bg-sand px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <RegistrationForm source="register" />
        </div>
      </section>
    </>
  );
}
