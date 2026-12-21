import { ArrowRight } from "lucide-react";
import { servicesIntro } from "@/content/site";
import { getServices } from "@/lib/cms";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceStack } from "./ServiceStack";

export async function Services() {
  const services = await getServices();
  return (
    <section id="services" className="container-page scroll-mt-28 py-14 sm:py-16 md:py-20">
      <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow={servicesIntro.eyebrow} title={servicesIntro.title} body={servicesIntro.body} />
        <div className="shrink-0">
          <Button href="/pricing" variant="outline" icon={<ArrowRight className="size-4" />}>
            Compare pricing
          </Button>
        </div>
      </div>

      <ServiceStack services={services} />
    </section>
  );
}
