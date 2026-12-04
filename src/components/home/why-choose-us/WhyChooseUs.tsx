import { Check } from "lucide-react";
import { whyChooseUs } from "@/data/home/why-choose-us";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { ImageFrame } from "@/components/shared/ImageFrame";
import { PhotoSlot } from "@/components/shared/PhotoSlot";

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className={`bg-butter ${sectionSpacing}`} aria-labelledby="why-heading">
      <Container className="grid items-center gap-10 tablet:grid-cols-2">
        <div>
          <SectionBadge>{whyChooseUs.badge}</SectionBadge>
          <h2 id="why-heading" className="mt-3 font-heading text-[2rem] leading-tight font-semibold text-navy md:text-[2.5rem] lg:text-[2.75rem]">
            {whyChooseUs.title}
          </h2>
          <p className="mt-3 text-base leading-7 md:text-lg">{whyChooseUs.description}</p>
          <ul className="mt-6 space-y-4">
            {whyChooseUs.reasons.map((reason) => (
              <li key={reason.id} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                  <Check className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-heading text-lg font-semibold text-navy">{reason.title}</span>
                  <span className="mt-1 block text-sm leading-6">{reason.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ImageFrame shape="arch" className="bg-butter">
          <PhotoSlot
            src={whyChooseUs.image}
            alt={whyChooseUs.imageAlt}
            className="aspect-[4/5] w-full"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </ImageFrame>
      </Container>
    </section>
  );
}
