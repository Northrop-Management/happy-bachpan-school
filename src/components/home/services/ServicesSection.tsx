import { services } from "@/data/home/services";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/home/services/ServiceCard";

export function ServicesSection() {
  return (
    <section id="services" className={sectionSpacing} aria-labelledby="services-heading">
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Day Care and Tuition"
          title="Care and extra learning, close to school"
          description="Two services families can ask about. Call the school to confirm timings and availability."
        />
        <div className="mt-8 grid gap-5">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
