import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/data/home/services";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { ServiceCard } from "@/components/home/services/ServiceCard";

function ServicePage({ id }: { id: "day-care" | "tuition" }) {
  const service = getService(id);
  if (!service) notFound();
  return (
    <>
      <PageHeader title={service.title} description={service.summary} />
      <section className={sectionSpacing}>
        <Container>
          <ServiceCard service={service} />
          <p className="mt-4 text-sm">Please call the school to confirm availability, food, and class timings.</p>
        </Container>
      </section>
    </>
  );
}

export const metadata: Metadata = pageMetadata(seo.dayCare.title, seo.dayCare.description, "/day-care");

export default function DayCarePage() {
  return <ServicePage id="day-care" />;
}
