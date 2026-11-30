import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { ProgramsGrid } from "@/components/home/programs/ProgramsGrid";

export const metadata: Metadata = pageMetadata(seo.programs.title, seo.programs.description, "/programs");

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Programs"
        title="Learning Journeys for Every Age"
        description="Age-appropriate programs designed to build curiosity, confidence and essential life skills."
      />
      <section className={sectionSpacing}>
        <Container>
          <ProgramsGrid />
        </Container>
      </section>
    </>
  );
}
