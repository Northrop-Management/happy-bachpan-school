import { highlights } from "@/data/home/highlights";
import { Container } from "@/components/shared/Container";
import { HighlightCard } from "@/components/home/highlights/HighlightCard";

export function SchoolHighlights() {
  return (
    <section aria-label="School highlights" className="relative z-10 bg-cream pt-2.5 pb-3 md:bg-transparent md:pt-0 md:pb-4">
      <Container>
        <ul className="grid auto-rows-[115px] grid-cols-2 gap-2.5 bg-transparent md:auto-rows-auto md:gap-0 md:rounded-[1.75rem] md:bg-white md:shadow-card lg:grid-cols-4">
          {highlights.map((item, index) => (
            <HighlightCard key={item.id} title={item.title} icon={item.icon} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
