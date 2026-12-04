import { testimonials } from "@/data/home/testimonials";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/home/testimonials/TestimonialCard";

export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className={sectionSpacing} aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeading id="testimonials-heading" align="center" eyebrow="Parent Testimonials" title="From our families" />
        <ul className="mt-8 grid gap-4 tablet:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
