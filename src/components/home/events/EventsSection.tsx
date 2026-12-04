import { events, eventsContent } from "@/data/events";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EventCard } from "@/components/home/events/EventCard";

export function EventsSection() {
  return (
    <section id="events" className={`bg-mint ${sectionSpacing}`} aria-labelledby="events-heading">
      <Container>
        <SectionHeading
          id="events-heading"
          eyebrow={eventsContent.badge}
          title={eventsContent.title}
          description={eventsContent.description}
        />
        <ul className="mt-8 grid gap-4 tablet:grid-cols-3">
          {events.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
