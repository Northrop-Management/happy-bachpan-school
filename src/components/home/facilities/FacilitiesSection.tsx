import { facilities } from "@/data/facilities";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FacilityCard } from "@/components/home/facilities/FacilityCard";

export function FacilitiesSection() {
  return (
    <section id="facilities" className={`bg-white ${sectionSpacing}`} aria-labelledby="facilities-heading">
      <Container>
        <SectionHeading
          id="facilities-heading"
          align="center"
          eyebrow="Our Facilities"
          title="Spaces made for little learners"
          description="Comfortable classrooms and careful routines, described only as the school presents them."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <li key={facility.id}>
              <FacilityCard facility={facility} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
