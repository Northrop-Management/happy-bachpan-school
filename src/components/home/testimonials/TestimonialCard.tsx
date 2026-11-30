import type { Testimonial } from "@/types/home";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="rounded-[1.5rem] bg-white p-6 shadow-soft ring-1 ring-mint">
      <blockquote className="text-base leading-7 text-navy">“{testimonial.quote}”</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-body">
        {testimonial.name}
        <span className="block font-medium">{testimonial.relation}</span>
      </figcaption>
    </figure>
  );
}
