import { highlights } from "@/data/home/highlights";
import { Container } from "@/components/shared/Container";
import { HighlightCard } from "@/components/home/highlights/HighlightCard";

export function SchoolHighlights() {
  return (
    <section aria-label="School highlights" className="relative z-10 bg-cream pt-2.5 pb-3 tablet:bg-transparent tablet:pt-0 tablet:pb-4">
      <Container>
        <ul className="grid auto-rows-[115px] grid-cols-2 gap-2.5 bg-transparent tablet:auto-rows-auto tablet:grid-cols-4 tablet:gap-0 tablet:rounded-[1.75rem] tablet:bg-white tablet:shadow-card">
          {highlights.map((item, index) => (
            <HighlightCard key={item.id} title={item.title} icon={item.icon} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
