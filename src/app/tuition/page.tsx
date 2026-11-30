import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService } from "@/data/home/services";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { ServiceCard } from "@/components/home/services/ServiceCard";

export const metadata: Metadata = pageMetadata(seo.tuition.title, seo.tuition.description, "/tuition");

export default function TuitionPage() {
  const service = getService("tuition");
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.title} description={service.summary} />
      <section className={sectionSpacing}>
        <Container>
          <ServiceCard service={service} />
          <p className="mt-4 text-sm">Batch timings are confirmed by the school. Call before visiting for a class.</p>
        </Container>
      </section>
    </>
  );
}
