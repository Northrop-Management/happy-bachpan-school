import { highlights } from "@/data/home/highlights";
import { Container } from "@/components/shared/Container";
import { HighlightCard } from "@/components/home/highlights/HighlightCard";

export function SchoolHighlights() {
  return (
    <section aria-label="School highlights" className="relative z-10 pb-4">
      <Container>
        <ul className="grid grid-cols-2 rounded-[1.75rem] bg-white shadow-card lg:grid-cols-4">
          {highlights.map((item, index) => (
            <HighlightCard key={item.id} title={item.title} icon={item.icon} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
