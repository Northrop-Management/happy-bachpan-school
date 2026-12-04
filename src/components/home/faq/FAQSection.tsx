import { faqContent, faqs } from "@/data/home/faqs";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

export function FAQSection() {
  return (
    <section id="faq" className={sectionSpacing} aria-labelledby="faq-heading">
      <Container className="grid items-start gap-8 tablet:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-heading" eyebrow={faqContent.badge} title={faqContent.title} description={faqContent.description} />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
