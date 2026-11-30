import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProgramsGrid } from "@/components/home/programs/ProgramsGrid";

export function ProgramsSection() {
  return (
    <section id="programs" className={`bg-mint ${sectionSpacing}`} aria-labelledby="programs-heading">
      <Container>
        <SectionHeading
          id="programs-heading"
          align="center"
          eyebrow="Our Programs"
          title="Learning Journeys for Every Age"
          description="Age-appropriate programs designed to build curiosity, confidence and essential life skills."
        />
        <ProgramsGrid />
      </Container>
    </section>
  );
}
