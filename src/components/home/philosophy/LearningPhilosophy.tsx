import { philosophy } from "@/data/home/philosophy";
import { sectionSpacing, surfaceTone } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function LearningPhilosophy() {
  return (
    <section id="philosophy" className={sectionSpacing} aria-labelledby="philosophy-heading">
      <Container>
        <SectionHeading
          id="philosophy-heading"
          align="center"
          eyebrow={philosophy.badge}
          title={philosophy.title}
          description={philosophy.description}
        />
        <ol className="relative mt-10 grid gap-4 tablet:grid-cols-3">
          <span className="absolute top-10 right-[16%] left-[16%] hidden border-t-2 border-dashed border-primary/30 tablet:block" aria-hidden />
          {philosophy.stages.map((stage, index) => (
            <li key={stage.id} className={`relative rounded-[1.75rem] p-6 text-center ${surfaceTone[stage.tone]}`}>
              <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-white font-heading text-lg font-semibold text-primary shadow-soft">
                {index + 1}
              </span>
              <p className="mt-4 text-xs font-bold tracking-[0.16em] text-primary uppercase">{stage.kicker}</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-navy">{stage.title}</h3>
              <p className="mt-2 text-base leading-7 text-body">{stage.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
